import { Router, Request, Response } from 'express';
import { Buildplate, Material, BuildplateMaterial, Job } from '@models';
const router: Router = Router();

router.get('/', async (req: Request, res: Response) => {
	let plates = await Buildplate.findAll();
	res.send(plates);
});

// get Buildplate by ID
router.get('/:id', async (req: Request, res: Response) => {
	let id = req.params.id;
	let plate = await Buildplate.findByPk(id, {
		include: [
			{ model: Material, as: 'materials' },
			{ model: Job, as: 'job' },
		],
	});

	if (!plate) return res.status(404).send();

	await plate.calculateCost();

	res.send(plate);
});
// Create new Buildplate
router.post('/', async (req: Request, res: Response) => {
	let plate = new Buildplate({
		name: req.body.name,
		description: req.body.description,
		count: req.body.count,
		printTime: req.body.printTime,
		totalMaterial: req.body.totalMaterial,
		jobId: req.body.jobId,
	});
	await plate.save();

	res.send(plate);
});
// edit buildplate
router.put('/', async (req: Request, res: Response) => {
	let id = req.body.id;
	let plate = await Buildplate.findByPk(id);

	if (!plate) return res.status(404).send();

	plate.setAttributes(req.body);
	await plate.save({
		fields: ['name', 'description', 'count', 'printed', 'printTime'],
	});
	res.send(plate);
});
// delete buildplate
router.delete('/:id', async (req: Request, res: Response) => {
	let id = req.params.id;
	let plate = await Buildplate.findByPk(id);
	if (!plate) return res.status(404).send();
	await plate.destroy();
	res.status(200).send();
});
// add material to plate
router.post('/:id/material/:mid', async (req: Request, res: Response) => {
	let id = req.params.id;
	let plate = await Buildplate.findByPk(id, {
		include: [{ model: Material, as: 'materials' }],
	});
	if (!plate) return res.status(404).send();

	let mid = req.params.mid;
	let material = await Material.findByPk(mid);
	if (!material) return res.status(404).send();

	let pm = await BuildplateMaterial.findOne({
		where: { buildplateId: id, materialId: mid },
	});
	if (pm) return res.status(200).send(plate);

	let amount = req.query.amount;
	if (amount == undefined) return res.status(400).send();

	pm = new BuildplateMaterial({
		buildplateId: id,
		materialId: mid,
		amount: amount,
	});
	await pm.save();
	await plate.reload({ include: [{ model: Material, as: 'materials' }] });
	res.send(plate);
});
// Update material amount
router.put('/:id/material/:mid', async (req: Request, res: Response) => {
	let id = req.params.id;
	let plate = await Buildplate.findByPk(id, {
		include: [{ model: Material, as: 'materials' }],
	});
	if (!plate) return res.status(404).send();

	let mid = req.params.mid;
	let material = await Material.findByPk(mid);
	if (!material) return res.status(404).send();

	let pm = await BuildplateMaterial.findOne({
		where: { buildplateId: id, materialId: mid },
	});
	if (!pm) return res.status(200).send(plate);

	let amount = req.query.amount;
	if (amount == undefined) return res.status(400).send();

	pm.amount = Number(amount || 1);
	await pm.save();
	await plate.reload({ include: [{ model: Material, as: 'materials' }] });
	res.send(plate);
});
// remove Material from plate
router.delete('/:id/material/:mid', async (req: Request, res: Response) => {
	let id = req.params.id;
	let plate = await Buildplate.findByPk(id, {
		include: [{ model: Material, as: 'materials' }],
	});
	if (!plate) return res.status(404).send();

	let mid = req.params.mid;
	let material = await Material.findByPk(mid);
	if (!material) return res.status(404).send();

	let pm = await BuildplateMaterial.findOne({
		where: { buildplateId: id, materialId: mid },
	});
	if (!pm) return res.status(404).send();

	await pm.destroy();

	res.status(200).send();
});

export default router;
