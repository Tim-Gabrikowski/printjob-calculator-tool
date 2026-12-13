import * as z from 'zod';

// Format of the catalog file (server/data/catalog.json). The objects are
// strict, so that a misspelled property is reported and not ignored.

/** Weights in grams; see FilamentTypeSchema for their meaning. */
const WeightsSchema = z.strictObject({
	net: z.int(),
	spool: z.int(),
	refill: z.int(),
});

/** Cents per single spool; see FilamentTypeSchema. */
const PricesSchema = z.strictObject({
	spool: z.int(),
	spoolBulk: z.int().optional(),
	refill: z.int().optional(),
	refillBulk: z.int().optional(),
});

/** Entries are matched by `key`, which defaults to `name`. */
const entry = {
	key: z.string().optional(),
	name: z.string(),
};

export const CatalogFileSchema = z.strictObject({
	vendors: z.array(
		z.strictObject({
			...entry,
			weights: WeightsSchema,
			types: z.array(
				z.strictObject({
					...entry,
					prices: PricesSchema,
					/** Overrides single weights of the vendor. */
					weights: WeightsSchema.partial().optional(),
					colors: z.array(
						z.strictObject({
							...entry,
							hex: z.string(),
						})
					),
				})
			),
		})
	),
});

export type CatalogFile = z.output<typeof CatalogFileSchema>;
