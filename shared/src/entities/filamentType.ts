import * as z from 'zod';
import { TimestampsSchema, UuidSchema } from '../common.js';

/** One row of the `filamentTypes` table: a material line of one vendor. */
export const FilamentTypeSchema = z.object({
	id: UuidSchema,
	vendorId: UuidSchema,
	key: z.string(),
	name: z.string(),
	/** List price, used while no spool of a color has a price. */
	centsPerKilo: z.int(),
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
