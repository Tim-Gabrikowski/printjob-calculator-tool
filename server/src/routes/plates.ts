import { Router } from 'express';
import { contracts } from '@printjob/shared';
import { Buildplate, BuildplateColor, FilamentColor, Job } from '@models';
import { colorType } from '@models/includes';
import { route } from '@/http/route';
import { NotFoundError } from '@/http/errors';

const router: Router = Router();
const api = contracts.plates;

/** The colors of a plate as in PlateColorSchema. */
const plateColors = {
	model: FilamentColor,
	as: 'colors',
	include: [colorType],
};
const withColors = { include: [plateColors] };

async function findPlate(id: string): Promise<Buildplate> {
	const plate = await Buildplate.findByPk(id);
	if (!plate) throw new NotFoundError('Buildplate');
	return plate;
}

async function findColor(id: string): Promise<FilamentColor> {
	const color = await FilamentColor.findByPk(id);
	if (!color) throw new NotFoundError('Color');
	return color;
}

function findAssignment(buildplateId: string, colorId: string) {
	return BuildplateColor.findOne({ where: { buildplateId, colorId } });
}

// list all buildplates
route(router, api.list, async () => Buildplate.findAll());

// get buildplate by ID
route(router, api.get, async ({ params }) => {
	const plate = await Buildplate.findByPk(params.id, {
		include: [
			plateColors,
			{ model: Job, as: 'job' },
		],
	});
	if (!plate) throw new NotFoundError('Buildplate');

	await plate.calculateCost();
	return plate;
});

// create new buildplate
route(router, api.create, async ({ body }) => {
	const job = await Job.findByPk(body.jobId);
	if (!job) throw new NotFoundError('Job');

	const plate = await Buildplate.create(body);
	// reload so nullable/defaulted columns are part of the response
	return plate.reload();
});

// edit buildplate
route(router, api.update, async ({ params, body }) => {
	const plate = await findPlate(params.id);

	plate.set(body);
	await plate.save({
		fields: ['name', 'description', 'count', 'printed', 'printTime'],
	});
	return plate;
});

// delete buildplate
route(router, api.remove, async ({ params }) => {
	const plate = await findPlate(params.id);
	await plate.destroy();
});

// add color to plate (no-op if it is already assigned)
route(router, api.addColor, async ({ params, body }) => {
	const plate = await findPlate(params.id);
	await findColor(params.colorId);

	const assignment = await findAssignment(params.id, params.colorId);
	if (!assignment) {
		await BuildplateColor.create({
			buildplateId: params.id,
			colorId: params.colorId,
			amount: body.amount,
		});
	}
	return plate.reload(withColors);
});

// update the amount of a color
route(router, api.updateColor, async ({ params, body }) => {
	const plate = await findPlate(params.id);
	await findColor(params.colorId);

	const assignment = await findAssignment(params.id, params.colorId);
	if (!assignment) throw new NotFoundError('Color assignment');

	assignment.amount = body.amount;
	await assignment.save();
	return plate.reload(withColors);
});

// remove color from plate
route(router, api.removeColor, async ({ params }) => {
	await findPlate(params.id);
	await findColor(params.colorId);

	const assignment = await findAssignment(params.id, params.colorId);
	if (!assignment) throw new NotFoundError('Color assignment');

	await assignment.destroy();
});

export default router;
