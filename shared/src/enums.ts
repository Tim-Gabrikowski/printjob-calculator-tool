import * as z from 'zod';

export enum JobStates {
	QUEUED = 'queued',
	PRINTING = 'printing',
	DONE = 'done',
	PAID = 'paid',
}

export const JobStateSchema = z.enum(JobStates);

/** A refill is filament without its own spool. */
export enum SpoolForms {
	SPOOL = 'spool',
	REFILL = 'refill',
}

export const SpoolFormSchema = z.enum(SpoolForms);
