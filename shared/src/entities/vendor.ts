import * as z from 'zod';
import { TimestampsSchema, UuidSchema } from '../common.js';

/**
 * One row of the `vendors` table. Read-only through the API: the rows come from
 * the catalog file.
 */
export const VendorSchema = z.object({
	id: UuidSchema,
	/** Identifies the entry in the catalog file. */
	key: z.string(),
	name: z.string(),
	/** No longer in the catalog file. */
	discontinued: z.boolean(),
	...TimestampsSchema.shape,
});

export type Vendor = z.output<typeof VendorSchema>;
