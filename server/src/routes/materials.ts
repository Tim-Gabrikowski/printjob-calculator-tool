import { Router, Request, Response } from 'express';
import { Material } from '@models';
import { Spool } from '@models/spool';
const router: Router = Router();

// list all materials
router.get('/', async (req: Request, res: Response) => {
	let materials = await Material.findAll({
		order: [
			['type', 'ASC'],
			['vendor', 'ASC'],
		],
		include: [{ model: Spool, as: 'spools' }],
	});
	res.send(materials);
});
// get single material by ID
router.get('/:id', async (req: Request, res: Response) => {
	let id = req.params.id;
	let material = await Material.findByPk(id, {
		include: [{ model: Spool, as: 'spools' }],
	});

	if (!material) {
		res.status(404).send();
		return;
	}

	res.send(material);
});
// create new Material
router.post('/', async (req: Request, res: Response) => {
	let material = new Material({
		vendor: req.body.vendor,
		type: req.body.type,
		colorName: req.body.colorName,
		colorHex: req.body.colorHex,
		centsPerKilo: req.body.centsPerKilo,
	});
	await material.save();

	res.send(material);
});
// update material
router.put('/', async (req: Request, res: Response) => {
	let id = req.body.id;
	let material = await Material.findByPk(id);

	if (!material) {
		res.status(404).send();
		return;
	}

	material.setAttributes(req.body);
	await material.save({
		fields: ['vendor', 'type', 'colorName', 'colorHex', 'centsPerKilo'],
	});
	res.send(material);
});
// delete material
router.delete('/:id', async (req: Request, res: Response) => {
	let id = req.params.id;
	let material = await Material.findByPk(id);
	if (!material) {
		res.status(404).send();
		return;
	}
	await material.destroy();
	res.status(200).send();
});

router.post('/:id/spools', async (req: Request, res: Response) => {
	let id = req.params.id;
	let material = await Material.findByPk(id);
	if (!material) {
		res.status(404).send();
		return;
	}

	let spool = new Spool({
		materialId: id,
		fullWeight: req.body.fullWeight || 0,
		emptyWeight: req.body.emptyWeight || 0,
		currentWeight: req.body.currentWeight || 0,
	});
	await spool.save();

	res.send(spool);
});

export default router;
