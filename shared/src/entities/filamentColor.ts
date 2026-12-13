import * as z from 'zod';
import { TimestampsSchema, UuidSchema } from '../common.js';

/** One row of the `filamentColors` table: a color of one filament type. */
export const FilamentColorSchema = z.object({
	id: UuidSchema,
	typeId: UuidSchema,
	key: z.string(),
	name: z.string(),
	/** Without the leading `#`. */
	hex: z.string(),
	discontinued: z.boolean(),
	...TimestampsSchema.shape,
});

export type FilamentColor = z.output<typeof FilamentColorSchema>;
