import * as z from 'zod';
import { TimestampsSchema, UuidSchema } from '../common.js';
import { JobStateSchema } from '../enums.js';

/** One row of the `jobs` table. */
export const JobSchema = z.object({
	id: UuidSchema,
	name: z.string(),
	recipient: z.string(),
	status: JobStateSchema,
	fileId: UuidSchema.nullable(),
	/** Total cost in cents, written by the cost calculation. */
	estimatedCost: z.int(),
	...TimestampsSchema.shape,
});

/** New jobs always start as `queued`; status is set by the server. */
export const JobCreateSchema = JobSchema.pick({ name: true, recipient: true });

export const JobUpdateSchema = JobSchema.pick({
	name: true,
	recipient: true,
	status: true,
	fileId: true,
}).partial();

export type Job = z.output<typeof JobSchema>;
export type JobCreate = z.input<typeof JobCreateSchema>;
export type JobUpdate = z.input<typeof JobUpdateSchema>;
