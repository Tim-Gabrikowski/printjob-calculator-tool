import { JobStates, type JobWithPlates } from '@printjob/shared';
import { groupJobs, printProgress, type JobFilter } from './job-groups';

const all: JobFilter = {
	search: '',
	status: '',
	hidePaid: false,
	sort: 'newest',
};

function job(
	id: string,
	name: string,
	status: JobStates,
	day: number,
	estimatedCost: number,
	plates: [printed: number, count: number][] = []
): JobWithPlates {
	return {
		id,
		name,
		recipient: 'Alex',
		status,
		estimatedCost,
		createdAt: new Date(2026, 0, day),
		buildplates: plates.map(([printed, count]) => ({ printed, count })),
	} as JobWithPlates;
}

const jobs = [
	job('a', 'Wheel', JobStates.DONE, 1, 300),
	job('b', 'Hook', JobStates.PRINTING, 2, 100),
	job('c', 'Box', JobStates.PRINTING, 3, 200),
];

const ids = (filter: Partial<JobFilter>) =>
	groupJobs(jobs, { ...all, ...filter })
		.flatMap((group) => group.jobs)
		.map((j) => j.id);

describe('job groups', () => {
	it('counts the finished prints, but not more than ordered', () => {
		const plates = job('d', 'Lid', JobStates.QUEUED, 1, 0, [
			[3, 2],
			[0, 2],
		]);
		expect(printProgress(plates)).toEqual({
			printed: 2,
			total: 4,
			percent: 50,
		});
		expect(printProgress(jobs[0]).percent).toBe(0);
	});

	it('groups by state with the sum of the costs', () => {
		const groups = groupJobs(jobs, all);
		expect(groups.map((g) => [g.status, g.jobs.length, g.cost])).toEqual([
			['printing', 2, 300],
			['done', 1, 300],
		]);
		expect(ids({})).toEqual(['c', 'b', 'a']);
	});

	it('hides paid jobs, unless they are asked for', () => {
		const paid = [job('p', 'Lamp', JobStates.PAID, 1, 100)];
		const found = (filter: Partial<JobFilter>) =>
			groupJobs(paid, { ...all, ...filter }).length;

		expect(found({})).toBe(1);
		expect(found({ hidePaid: true })).toBe(0);
		expect(found({ hidePaid: true, status: JobStates.PAID })).toBe(1);
	});

	it('filters and sorts', () => {
		expect(ids({ search: 'alex hook' })).toEqual(['b']);
		expect(ids({ status: JobStates.DONE })).toEqual(['a']);
		expect(ids({ sort: 'name' })).toEqual(['c', 'b', 'a']);
		expect(ids({ sort: 'price' })).toEqual(['c', 'b', 'a']);
	});
});
