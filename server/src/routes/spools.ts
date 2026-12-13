import { Router } from 'express';
import { contracts, SpoolForms } from '@printjob/shared';
import type { Transaction } from 'sequelize';
import { FilamentColor, FilamentType, Spool, Vendor, sequelize } from '@models';
import { route } from '@/http/route';
import { HttpError, NotFoundError } from '@/http/errors';

const router: Router = Router();
const api = contracts.spools;

/** What SpoolDetail contains besides the spool itself. */
const withColor = {
	model: FilamentColor,
	as: 'color',
	include: [
		{
			model: FilamentType,
			as: 'type',
			include: [{ model: Vendor, as: 'vendor' }],
		},
	],
};

async function findSpool(id: number, transaction?: Transaction): Promise<Spool> {
	const spool = await Spool.findByPk(id, { include: [withColor], transaction });
	if (!spool) throw new NotFoundError('Spool');
	return spool;
}

async function findColor(id: string): Promise<FilamentColor> {
	const color = await FilamentColor.findByPk(id, {
		include: [{ model: FilamentType, as: 'type' }],
	});
	if (!color) throw new NotFoundError('Color');
	return color;
}

// list all spools
route(router, api.list, async () =>
	Spool.findAll({ include: [withColor], order: [['id', 'ASC']] })
);

// get single spool by ID
route(router, api.get, async ({ params }) => findSpool(params.id));

// delete spool
route(router, api.remove, async ({ params }) => {
	const spool = await findSpool(params.id);
	await spool.destroy();
});

// create one or more identical spools
route(router, api.create, async ({ body }) => {
	const { quantity = 1, ...fields } = body;
	const type = (await findColor(fields.colorId)).type!;

	const emptyWeight =
		fields.emptyWeight ??
		(fields.form === SpoolForms.REFILL ? type.refillWeight : type.spoolWeight);
	const fullWeight = fields.fullWeight ?? emptyWeight + type.netWeight;
	const values = {
		...fields,
		emptyWeight,
		fullWeight,
		currentWeight: fields.currentWeight ?? fullWeight,
	};

	// one by one: MySQL does not report all ids of a bulk insert
	const ids = await sequelize.transaction(async (transaction) => {
		const created: number[] = [];
		for (let i = 0; i < quantity; i++) {
			created.push((await Spool.create(values, { transaction })).id);
		}
		return created;
	});
	return Spool.findAll({
		where: { id: ids },
		include: [withColor],
		order: [['id', 'ASC']],
	});
});

// update spool
route(router, api.update, async ({ params, body }) => {
	const spool = await findSpool(params.id);
	if (body.colorId !== undefined) await findColor(body.colorId);

	spool.set(body);
	await spool.save({
		fields: [
			'colorId',
			'form',
			'opened',
			'emptyWeight',
			'fullWeight',
			'currentWeight',
			'priceCents',
			'location',
		],
	});
	// reload, the color may have changed
	return spool.reload({ include: [withColor] });
});

// put a refill on a spool; the amount of filament stays the same
route(router, api.mount, async ({ params, body }) => {
	const spool = await findSpool(params.id);
	if (spool.form !== SpoolForms.REFILL) {
		throw new HttpError(409, 'CONFLICT', 'Spool is not a refill');
	}

	const emptyWeight = body.emptyWeight ?? spool.color!.type!.spoolWeight;
	const difference = emptyWeight - spool.emptyWeight;
	return spool.update({
		form: SpoolForms.SPOOL,
		opened: true,
		emptyWeight,
		fullWeight: spool.fullWeight + difference,
		currentWeight: spool.currentWeight + difference,
	});
});

export default router;
