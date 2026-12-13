import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { CatalogFileSchema, z, type CatalogFile } from '@printjob/shared';
import type { Transaction } from 'sequelize';
import { FilamentColor, FilamentType, Vendor, sequelize } from '@models';

// the same relative path from src/services and from dist/services
const CATALOG_PATH = path.resolve(__dirname, '../../data/catalog.json');

/** The database compares keys without regard to case. */
const normalize = (key: string) => key.toLowerCase();

const keyOf = (entry: { key?: string; name: string }) => entry.key ?? entry.name;

function assertUniqueKeys(
	entries: { key?: string; name: string }[],
	where: string
): void {
	const seen = new Set<string>();
	for (const entry of entries) {
		const key = normalize(keyOf(entry));
		if (seen.has(key)) {
			throw new Error(`Duplicate entry "${keyOf(entry)}" in ${where}`);
		}
		seen.add(key);
	}
}

async function readCatalog(): Promise<CatalogFile> {
	const json: unknown = JSON.parse(await readFile(CATALOG_PATH, 'utf8'));
	const result = CatalogFileSchema.safeParse(json);
	if (!result.success) {
		throw new Error(z.prettifyError(result.error));
	}

	const { vendors } = result.data;
	assertUniqueKeys(vendors, 'vendors');
	for (const vendor of vendors) {
		assertUniqueKeys(vendor.types, vendor.name);
		for (const type of vendor.types) {
			assertUniqueKeys(type.colors, `${vendor.name} / ${type.name}`);
		}
	}
	return result.data;
}

type CatalogRow = Vendor | FilamentType | FilamentColor;

/**
 * Creates or updates one row per entry and marks the rows without an entry as
 * discontinued. Returns the rows in the order of the entries.
 */
async function syncRows<E extends { key?: string; name: string }, R extends CatalogRow>(
	entries: E[],
	existing: R[],
	save: (entry: E, row: R | undefined) => Promise<R>,
	transaction: Transaction
): Promise<[E, R][]> {
	const byKey = new Map(existing.map((row) => [normalize(row.key), row]));
	const synced: [E, R][] = [];

	for (const entry of entries) {
		const key = normalize(keyOf(entry));
		synced.push([entry, await save(entry, byKey.get(key))]);
		byKey.delete(key);
	}
	for (const row of byKey.values()) {
		row.discontinued = true;
		await row.save({ transaction });
	}
	return synced;
}

/**
 * Imports the catalog file into the database. Rows are matched by key and never
 * deleted, so that references to them stay valid.
 */
export async function importCatalog(): Promise<void> {
	const catalog = await readCatalog();

	await sequelize.transaction(async (transaction) => {
		const vendors = await syncRows(
			catalog.vendors,
			await Vendor.findAll({ transaction }),
			async (entry, row) => {
				const values = {
					key: keyOf(entry),
					name: entry.name,
					discontinued: false,
				};
				return row
					? row.update(values, { transaction })
					: Vendor.create(values, { transaction });
			},
			transaction
		);

		// types and colors of a discontinued vendor are discontinued as well
		const types = await FilamentType.findAll({ transaction });
		const colors = await FilamentColor.findAll({ transaction });
		const seenTypes = new Set<string>();
		const seenColors = new Set<string>();

		for (const [vendorEntry, vendor] of vendors) {
			const syncedTypes = await syncRows(
				vendorEntry.types,
				types.filter((type) => type.vendorId === vendor.id),
				async (entry, row) => {
					const weights = { ...vendorEntry.weights, ...entry.weights };
					const values = {
						vendorId: vendor.id,
						key: keyOf(entry),
						name: entry.name,
						spoolPriceCents: entry.prices.spool,
						spoolBulkPriceCents: entry.prices.spoolBulk ?? null,
						refillPriceCents: entry.prices.refill ?? null,
						refillBulkPriceCents: entry.prices.refillBulk ?? null,
						netWeight: weights.net,
						spoolWeight: weights.spool,
						refillWeight: weights.refill,
						discontinued: false,
					};
					return row
						? row.update(values, { transaction })
						: FilamentType.create(values, { transaction });
				},
				transaction
			);

			for (const [typeEntry, type] of syncedTypes) {
				seenTypes.add(type.id);
				const syncedColors = await syncRows(
					typeEntry.colors,
					colors.filter((color) => color.typeId === type.id),
					async (entry, row) => {
						const values = {
							typeId: type.id,
							key: keyOf(entry),
							name: entry.name,
							hex: entry.hex,
							discontinued: false,
						};
						return row
							? row.update(values, { transaction })
							: FilamentColor.create(values, { transaction });
					},
					transaction
				);
				for (const [, color] of syncedColors) seenColors.add(color.id);
			}
		}

		for (const type of types) {
			if (!seenTypes.has(type.id)) {
				await type.update({ discontinued: true }, { transaction });
			}
		}
		for (const color of colors) {
			if (!seenColors.has(color.id)) {
				await color.update({ discontinued: true }, { transaction });
			}
		}
	});
}
