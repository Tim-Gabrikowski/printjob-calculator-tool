import * as z from 'zod';
import { generatedKeys, TimestampsSchema, UuidSchema } from '../common.js';

/** One row of the `materials` table. */
export const MaterialSchema = z.object({
	id: UuidSchema,
	vendor: z.string(),
	type: z.string(),
	colorName: z.string(),
	colorHex: z.string(),
	centsPerKilo: z.int(),
	...TimestampsSchema.shape,
});

/** Columns with a database default may be left out. */
export const MaterialCreateSchema = MaterialSchema.omit(generatedKeys).partial({
	vendor: true,
	type: true,
	colorName: true,
	colorHex: true,
});

export const MaterialUpdateSchema = MaterialSchema.pick({
	vendor: true,
	type: true,
	colorName: true,
	colorHex: true,
	centsPerKilo: true,
}).partial();

export type Material = z.output<typeof MaterialSchema>;
export type MaterialCreate = z.input<typeof MaterialCreateSchema>;
export type MaterialUpdate = z.input<typeof MaterialUpdateSchema>;
