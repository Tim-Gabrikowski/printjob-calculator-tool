import * as z from 'zod';
import { TimestampsSchema, UuidSchema } from '../common.js';

/**
 * One row of the `buildplateColors` join table
 * (composite primary key buildplateId + colorId).
 */
export const BuildplateColorSchema = z.object({
	buildplateId: UuidSchema,
	colorId: UuidSchema,
	/** Filament used per plate, in grams. */
	amount: z.int(),
	...TimestampsSchema.shape,
});

/** Body for assigning a color to a plate or changing its amount. */
export const ColorAmountSchema = BuildplateColorSchema.pick({
	amount: true,
});

export type BuildplateColor = z.output<typeof BuildplateColorSchema>;
export type ColorAmount = z.input<typeof ColorAmountSchema>;
