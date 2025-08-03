import { Router, Request, Response } from 'express';
import { Buildplate, Job } from '@models';
import { JobStates } from '@ctypes/enums';
const router: Router = Router();

// list all jobs
router.get('/', async (req: Request, res: Response) => {
	let jobs = await Job.findAll({
		include: [{ model: Buildplate, as: 'buildplates' }],
	});
	res.send(jobs);
});
// get detail of job by id
router.get('/:id', async (req: Request, res: Response) => {
	let id = req.params.id;
	let job = await Job.findByPk(id, {
		include: [{ model: Buildplate, as: 'buildplates' }],
	});

	if (!job) {
		res.status(404).send();
		return;
	}

	await job.calculateCost();

	res.send(job);
});
// create new job
router.post('/', async (req: Request, res: Response) => {
	let job = new Job({
		name: req.body.name,
		recipient: req.body.recipient,
		status: JobStates.QUEUED,
	});
	await job.save();

	res.send(job);
});
// update Job
router.put('/', async (req: Request, res: Response) => {
	let id = req.body.id;
	let job = await Job.findByPk(id);

	if (!job) {
		res.status(404).send();
		return;
	}

	job.setAttributes(req.body);

	await job.save({
		fields: ['name', 'recipient', 'status', 'fileId', 'estimatedCost'],
	});
	await job.calculateCost();

	res.send(job);
});
// delete job
router.delete('/:id', async (req: Request, res: Response) => {
	let id = req.params.id;
	let job = await Job.findByPk(id);
	if (!job) {
		res.status(404).send();
		return;
	}
	await job.destroy();
	res.status(200).send();
});

export default router;
