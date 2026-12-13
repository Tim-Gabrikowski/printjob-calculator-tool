import * as z from 'zod';
import { generatedKeys, TimestampsSchema, UuidSchema } from '../common.js';

/** One row of the `buildplates` table. */
export const BuildplateSchema = z.object({
	id: UuidSchema,
	jobId: UuidSchema.nullable(),
	name: z.string().nullable(),
	description: z.string().nullable(),
	/** How many times this plate has to be printed. */
	count: z.int(),
	/** How many times it has been printed already. */
	printed: z.int(),
	/** Print time of one plate in minutes. */
	printTime: z.int(),
	...TimestampsSchema.shape,
});

/** A new plate always belongs to a job; nullable/defaulted columns are optional. */
export const BuildplateCreateSchema = BuildplateSchema.omit(generatedKeys)
	.extend({ jobId: UuidSchema })
	.partial({ name: true, description: true, count: true, printed: true });

export const BuildplateUpdateSchema = BuildplateSchema.pick({
	name: true,
	description: true,
	count: true,
	printed: true,
	printTime: true,
}).partial();

export type Buildplate = z.output<typeof BuildplateSchema>;
export type BuildplateCreate = z.input<typeof BuildplateCreateSchema>;
export type BuildplateUpdate = z.input<typeof BuildplateUpdateSchema>;
