import { JobStates, type JobWithPlates } from '@printjob/shared';

export type JobSort = 'newest' | 'name' | 'price';

export interface JobFilter {
	search: string;
	/** A job state, or '' for all. */
	status: JobStates | '';
	/** Has no effect while `status` asks for a state. */
	hidePaid: boolean;
	sort: JobSort;
}

export interface JobGroup {
	status: JobStates;
	/** Sum of the estimated costs, in cents. */
	cost: number;
	jobs: JobWithPlates[];
}

/** What is being worked on comes first. */
const ORDER = [
	JobStates.PRINTING,
	JobStates.QUEUED,
	JobStates.DONE,
	JobStates.PAID,
];

/** How many of the prints of a job are finished. */
export function printProgress(job: JobWithPlates): {
	printed: number;
	total: number;
	percent: number;
} {
	let printed = 0;
	let total = 0;
	for (const plate of job.buildplates) {
		printed += Math.min(plate.printed, plate.count);
		total += plate.count;
	}
	const percent = total > 0 ? Math.round((printed / total) * 100) : 0;
	return { printed, total, percent };
}

function matches(job: JobWithPlates, filter: JobFilter): boolean {
	if (filter.status) {
		if (job.status !== filter.status) return false;
	} else if (filter.hidePaid && job.status === JobStates.PAID) {
		return false;
	}

	const text = [job.name, job.recipient, job.id].join(' ').toLowerCase();
	// every word has to appear somewhere
	return filter.search
		.toLowerCase()
		.split(/\s+/)
		.every((word) => text.includes(word));
}

function compare(sort: JobSort) {
	return (a: JobWithPlates, b: JobWithPlates) => {
		if (sort === 'name') return a.name.localeCompare(b.name);
		if (sort === 'price') return b.estimatedCost - a.estimatedCost;
		return b.createdAt.getTime() - a.createdAt.getTime();
	};
}

/** Filters the jobs and groups them by state; empty groups are left out. */
export function groupJobs(
	jobs: JobWithPlates[],
	filter: JobFilter
): JobGroup[] {
	const found = jobs
		.filter((job) => matches(job, filter))
		.sort(compare(filter.sort));

	return ORDER.map((status) => {
		const group = found.filter((job) => job.status === status);
		const cost = group.reduce((sum, job) => sum + job.estimatedCost, 0);
		return { status, cost, jobs: group };
	}).filter((group) => group.jobs.length > 0);
}
