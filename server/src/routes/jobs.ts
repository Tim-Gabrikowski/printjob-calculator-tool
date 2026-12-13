import { Router } from 'express';
import { contracts, JobStates } from '@printjob/shared';
import { Buildplate, Job } from '@models';
import { route } from '@/http/route';
import { NotFoundError } from '@/http/errors';

const router: Router = Router();
const api = contracts.jobs;

async function findJob(id: string): Promise<Job> {
	const job = await Job.findByPk(id);
	if (!job) throw new NotFoundError('Job');
	return job;
}

// list all jobs
route(router, api.list, async () =>
	Job.findAll({
		include: [{ model: Buildplate, as: 'buildplates' }],
	})
);

// get detail of job by id
route(router, api.get, async ({ params }) => {
	const job = await Job.findByPk(params.id, {
		include: [{ model: Buildplate, as: 'buildplates' }],
	});
	if (!job) throw new NotFoundError('Job');

	await job.calculateCost();
	return job;
});

// create new job
route(router, api.create, async ({ body }) => {
	const job = await Job.create({ ...body, status: JobStates.QUEUED });
	// reload so columns without a default (e.g. fileId) are part of the response
	return job.reload();
});

// update job
route(router, api.update, async ({ params, body }) => {
	const job = await findJob(params.id);

	job.set(body);
	await job.save({ fields: ['name', 'recipient', 'status', 'fileId'] });
	await job.calculateCost();
	return job;
});

// delete job
route(router, api.remove, async ({ params }) => {
	const job = await findJob(params.id);
	await job.destroy();
});

export default router;
