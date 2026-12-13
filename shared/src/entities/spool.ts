import * as z from 'zod';
import {
	generatedKeys,
	SpoolIdSchema,
	TimestampsSchema,
	UuidSchema,
} from '../common.js';

/** One row of the `spools` table. */
export const SpoolSchema = z.object({
	id: SpoolIdSchema,
	materialId: UuidSchema.nullable(),
	fullWeight: z.int(),
	emptyWeight: z.int(),
	currentWeight: z.int(),
	...TimestampsSchema.shape,
});

/** A new spool always belongs to a material; weights default to 0. */
export const SpoolCreateSchema = SpoolSchema.omit(generatedKeys)
	.extend({ materialId: UuidSchema })
	.partial({ fullWeight: true, emptyWeight: true, currentWeight: true });

export const SpoolUpdateSchema = SpoolSchema.pick({
	fullWeight: true,
	emptyWeight: true,
	currentWeight: true,
}).partial();

export type Spool = z.output<typeof SpoolSchema>;
export type SpoolCreate = z.input<typeof SpoolCreateSchema>;
export type SpoolUpdate = z.input<typeof SpoolUpdateSchema>;
