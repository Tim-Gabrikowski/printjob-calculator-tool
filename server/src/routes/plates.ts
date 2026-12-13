import { Router } from 'express';
import { contracts } from '@printjob/shared';
import { Buildplate, BuildplateMaterial, Job, Material } from '@models';
import { route } from '@/http/route';
import { NotFoundError } from '@/http/errors';

const router: Router = Router();
const api = contracts.plates;

const withMaterials = { include: [{ model: Material, as: 'materials' }] };

async function findPlate(id: string): Promise<Buildplate> {
	const plate = await Buildplate.findByPk(id);
	if (!plate) throw new NotFoundError('Buildplate');
	return plate;
}

async function findMaterial(id: string): Promise<Material> {
	const material = await Material.findByPk(id);
	if (!material) throw new NotFoundError('Material');
	return material;
}

function findAssignment(buildplateId: string, materialId: string) {
	return BuildplateMaterial.findOne({ where: { buildplateId, materialId } });
}

// list all buildplates
route(router, api.list, async () => Buildplate.findAll());

// get buildplate by ID
route(router, api.get, async ({ params }) => {
	const plate = await Buildplate.findByPk(params.id, {
		include: [
			{ model: Material, as: 'materials' },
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

// add material to plate (no-op if it is already assigned)
route(router, api.addMaterial, async ({ params, body }) => {
	const plate = await findPlate(params.id);
	await findMaterial(params.materialId);

	const assignment = await findAssignment(params.id, params.materialId);
	if (!assignment) {
		await BuildplateMaterial.create({
			buildplateId: params.id,
			materialId: params.materialId,
			amount: body.amount,
		});
	}
	return plate.reload(withMaterials);
});

// update material amount
route(router, api.updateMaterial, async ({ params, body }) => {
	const plate = await findPlate(params.id);
	await findMaterial(params.materialId);

	const assignment = await findAssignment(params.id, params.materialId);
	if (!assignment) throw new NotFoundError('Material assignment');

	assignment.amount = body.amount;
	await assignment.save();
	return plate.reload(withMaterials);
});

// remove material from plate
route(router, api.removeMaterial, async ({ params }) => {
	await findPlate(params.id);
	await findMaterial(params.materialId);

	const assignment = await findAssignment(params.id, params.materialId);
	if (!assignment) throw new NotFoundError('Material assignment');

	await assignment.destroy();
});

export default router;
