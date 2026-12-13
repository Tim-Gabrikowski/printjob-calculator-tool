import * as z from 'zod';
import { TimestampsSchema, UuidSchema } from '../common.js';

/** One row of the `filamentTypes` table: a material line of one vendor. */
export const FilamentTypeSchema = z.object({
	id: UuidSchema,
	vendorId: UuidSchema,
	key: z.string(),
	name: z.string(),
	/**
	 * List prices of one spool in cents. `spoolPriceCents` is also used for the
	 * cost of a color while none of its spools has a price.
	 */
	spoolPriceCents: z.int(),
	spoolBulkPriceCents: z.int().nullable(),
	refillPriceCents: z.int().nullable(),
	refillBulkPriceCents: z.int().nullable(),
	/** Filament on a new spool, in grams. */
	netWeight: z.int(),
	/** Weight of an empty spool, in grams. */
	spoolWeight: z.int(),
	/** Weight of what is left of an empty refill, in grams. */
	refillWeight: z.int(),
	discontinued: z.boolean(),
	...TimestampsSchema.shape,
});

export type FilamentType = z.output<typeof FilamentTypeSchema>;
