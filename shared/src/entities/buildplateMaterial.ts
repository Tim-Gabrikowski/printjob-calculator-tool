import * as z from 'zod';
import { TimestampsSchema, UuidSchema } from '../common.js';

/**
 * One row of the `buildplateMaterials` join table
 * (composite primary key buildplateId + materialId).
 */
export const BuildplateMaterialSchema = z.object({
	buildplateId: UuidSchema,
	materialId: UuidSchema,
	/** Material used per plate, in grams. */
	amount: z.int(),
	...TimestampsSchema.shape,
});

/** Body for assigning a material to a plate or changing its amount. */
export const MaterialAmountSchema = BuildplateMaterialSchema.pick({
	amount: true,
});

export type BuildplateMaterial = z.output<typeof BuildplateMaterialSchema>;
export type MaterialAmount = z.input<typeof MaterialAmountSchema>;
