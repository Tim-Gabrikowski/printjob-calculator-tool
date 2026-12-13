import * as z from 'zod';
import { UuidSchema } from '../common.js';

/** Computed (not stored) cost breakdown of one plate. Amounts in cents. */
export const PlateCostCalculationSchema = z.object({
	plateId: UuidSchema,
	materialCost: z.number(),
	timeCost: z.number(),
	plateFixCost: z.number(),
	totalPlateCost: z.number(),
	printAmount: z.int(),
	totalPrintCost: z.number(),
});

/** Computed (not stored) cost breakdown of a job. Amounts in cents. */
export const JobCostCalculationSchema = z.object({
	jobId: UuidSchema,
	jobSetupCost: z.number(),
	colorsCount: z.int(),
	costPerColor: z.number(),
	colorCostTotal: z.number(),
	setupCostTotal: z.number(),
	printCostTotal: z.number(),
	totalJobCost: z.number(),
	plates: z.array(PlateCostCalculationSchema),
});

export type PlateCostCalculation = z.output<typeof PlateCostCalculationSchema>;
export type JobCostCalculation = z.output<typeof JobCostCalculationSchema>;
