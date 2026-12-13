import type { SpoolDetail } from '@printjob/shared';

export type SpoolSort = 'color' | 'remaining';

export interface SpoolFilter {
	search: string;
	/** Vendor id, or '' for all. */
	vendorId: string;
	/** Filament type id, or '' for all. */
	typeId: string;
	hideEmpty: boolean;
	sort: SpoolSort;
}

export interface TypeGroup {
	id: string;
	name: string;
	grams: number;
	spools: SpoolDetail[];
}

export interface VendorGroup {
	id: string;
	name: string;
	grams: number;
	count: number;
	types: TypeGroup[];
}

/** Filament left on a spool, in grams. */
export function remainingGrams(spool: SpoolDetail): number {
	return Math.max(0, spool.currentWeight - spool.emptyWeight);
}

/** Filament on the spool when it was new, in grams. */
export function spoolSize(spool: SpoolDetail): number {
	return spool.fullWeight - spool.emptyWeight;
}

export function remainingPercent(spool: SpoolDetail): number {
	const size = spoolSize(spool);
	if (size <= 0) return 0;
	return Math.min(100, Math.round((remainingGrams(spool) / size) * 100));
}

function matches(spool: SpoolDetail, filter: SpoolFilter): boolean {
	const { color } = spool;
	if (filter.hideEmpty && remainingGrams(spool) === 0) return false;
	if (filter.vendorId && color.type.vendorId !== filter.vendorId) return false;
	if (filter.typeId && color.typeId !== filter.typeId) return false;

	const text = [
		spool.id,
		color.type.vendor.name,
		color.type.name,
		color.name,
		spool.location,
	]
		.join(' ')
		.toLowerCase();
	// every word has to appear somewhere
	return filter.search
		.toLowerCase()
		.split(/\s+/)
		.every((word) => text.includes(word));
}

function compare(sort: SpoolSort) {
	return (a: SpoolDetail, b: SpoolDetail) =>
		(sort === 'remaining'
			? remainingGrams(a) - remainingGrams(b)
			: a.color.name.localeCompare(b.color.name)) || a.id - b.id;
}

/** Filters the spools and groups them by vendor, then filament type. */
export function groupSpools(
	spools: SpoolDetail[],
	filter: SpoolFilter
): VendorGroup[] {
	const vendors = new Map<string, VendorGroup>();
	const types = new Map<string, TypeGroup>();
	const sorted = spools
		.filter((spool) => matches(spool, filter))
		.sort(compare(filter.sort));

	for (const spool of sorted) {
		const { type } = spool.color;
		let vendor = vendors.get(type.vendorId);
		if (!vendor) {
			vendor = {
				id: type.vendorId,
				name: type.vendor.name,
				grams: 0,
				count: 0,
				types: [],
			};
			vendors.set(vendor.id, vendor);
		}
		let group = types.get(type.id);
		if (!group) {
			group = { id: type.id, name: type.name, grams: 0, spools: [] };
			types.set(group.id, group);
			vendor.types.push(group);
		}
		group.spools.push(spool);
		group.grams += remainingGrams(spool);
		vendor.grams += remainingGrams(spool);
		vendor.count++;
	}

	const byName = (a: { name: string }, b: { name: string }) =>
		a.name.localeCompare(b.name);
	for (const vendor of vendors.values()) vendor.types.sort(byName);
	return [...vendors.values()].sort(byName);
}
