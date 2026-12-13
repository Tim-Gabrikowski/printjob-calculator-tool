import { Router } from 'express';
import { contracts } from '@printjob/shared';
import { Material, Spool } from '@models';
import { route } from '@/http/route';
import { NotFoundError } from '@/http/errors';

const router: Router = Router();
const api = contracts.spools;

async function findSpool(id: number): Promise<Spool> {
	const spool = await Spool.findByPk(id);
	if (!spool) throw new NotFoundError('Spool');
	return spool;
}

// list all spools
route(router, api.list, async () =>
	Spool.findAll({
		include: [{ model: Material, as: 'material' }],
	})
);

// get single spool by ID
route(router, api.get, async ({ params }) => {
	const spool = await Spool.findByPk(params.id, {
		include: [{ model: Material, as: 'material' }],
	});
	if (!spool) throw new NotFoundError('Spool');
	return spool;
});

// delete spool
route(router, api.remove, async ({ params }) => {
	const spool = await findSpool(params.id);
	await spool.destroy();
});

// create new spool (weights default to 0)
route(router, api.create, async ({ body }) => {
	const material = await Material.findByPk(body.materialId);
	if (!material) throw new NotFoundError('Material');

	const spool = await Spool.create(body);
	return spool.reload();
});

// update spool
route(router, api.update, async ({ params, body }) => {
	const spool = await findSpool(params.id);

	spool.set(body);
	await spool.save({
		fields: ['fullWeight', 'emptyWeight', 'currentWeight'],
	});
	return spool;
});

export default router;
