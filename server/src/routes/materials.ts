import { Router } from 'express';
import { contracts } from '@printjob/shared';
import { Material, Spool } from '@models';
import { route } from '@/http/route';
import { NotFoundError } from '@/http/errors';

const router: Router = Router();
const api = contracts.materials;

async function findMaterial(id: string): Promise<Material> {
	const material = await Material.findByPk(id);
	if (!material) throw new NotFoundError('Material');
	return material;
}

// list all materials
route(router, api.list, async () =>
	Material.findAll({
		order: [
			['type', 'ASC'],
			['vendor', 'ASC'],
		],
		include: [{ model: Spool, as: 'spools' }],
	})
);

// get single material by ID
route(router, api.get, async ({ params }) => {
	const material = await Material.findByPk(params.id, {
		include: [{ model: Spool, as: 'spools' }],
	});
	if (!material) throw new NotFoundError('Material');
	return material;
});

// create new material
route(router, api.create, async ({ body }) => {
	const material = await Material.create(body);
	// reload so database defaults are part of the response
	return material.reload();
});

// update material
route(router, api.update, async ({ params, body }) => {
	const material = await findMaterial(params.id);

	material.set(body);
	await material.save({
		fields: ['vendor', 'type', 'colorName', 'colorHex', 'centsPerKilo'],
	});
	return material;
});

// delete material
route(router, api.remove, async ({ params }) => {
	const material = await findMaterial(params.id);
	await material.destroy();
});

export default router;
