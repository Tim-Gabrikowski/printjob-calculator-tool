import * as z from 'zod';

export enum JobStates {
	QUEUED = 'queued',
	PRINTING = 'printing',
	DONE = 'done',
	PAID = 'paid',
}

export const JobStateSchema = z.enum(JobStates);
