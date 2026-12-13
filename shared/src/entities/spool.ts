import * as z from 'zod';
import {
	generatedKeys,
	SpoolIdSchema,
	TimestampsSchema,
	UuidSchema,
} from '../common.js';
import { SpoolFormSchema } from '../enums.js';

/**
 * One row of the `spools` table. Weights are in grams, as measured on a scale:
 * they include the empty spool or core.
 */
export const SpoolSchema = z.object({
	id: SpoolIdSchema,
	colorId: UuidSchema,
	form: SpoolFormSchema,
	opened: z.boolean(),
	emptyWeight: z.int(),
	fullWeight: z.int(),
	currentWeight: z.int(),
	/** What was paid for this spool. */
	priceCents: z.int().nullable(),
	/** Where the spool is stored. */
	location: z.string().nullable(),
	...TimestampsSchema.shape,
});

/**
 * Creates `quantity` identical spools. Weights that are left out come from the
 * filament type of the color.
 */
export const SpoolCreateSchema = SpoolSchema.omit(generatedKeys)
	.partial({
		opened: true,
		emptyWeight: true,
		fullWeight: true,
		currentWeight: true,
		priceCents: true,
		location: true,
	})
	.extend({ quantity: z.int().min(1).max(100).optional() });

export const SpoolUpdateSchema = SpoolSchema.pick({
	colorId: true,
	form: true,
	opened: true,
	emptyWeight: true,
	fullWeight: true,
	currentWeight: true,
	priceCents: true,
	location: true,
}).partial();

/** Puts a refill on an empty spool. */
export const SpoolMountSchema = z.object({
	/** Weight of the empty spool; defaults to the one of the filament type. */
	emptyWeight: z.int().optional(),
});

export type Spool = z.output<typeof SpoolSchema>;
export type SpoolCreate = z.input<typeof SpoolCreateSchema>;
export type SpoolUpdate = z.input<typeof SpoolUpdateSchema>;
export type SpoolMount = z.input<typeof SpoolMountSchema>;
