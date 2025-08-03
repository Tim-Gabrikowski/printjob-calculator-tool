import { Router, Request, Response } from 'express';
import { Material } from '@models';
import { Spool } from '@models';
const router: Router = Router();

// list all spools
router.get('/', async (req: Request, res: Response) => {
	let spools = await Spool.findAll({
		include: [{ model: Material, as: 'material' }],
	});
	res.send(spools);
});
// get single spool by ID
router.get('/:id', async (req: Request, res: Response) => {
	let id = req.params.id;
	let spool = await Spool.findByPk(id, {
		include: [{ model: Material, as: 'material' }],
	});

	if (!spool) {
		res.status(404).send();
		return;
	}

	res.send(spool);
});

// delete spool
router.delete('/:id', async (req: Request, res: Response) => {
	let id = req.params.id;
	let spool = await Spool.findByPk(id);
	if (!spool) {
		res.status(404).send();
		return;
	}
	await spool.destroy();
	res.status(200).send();
});

// create new spool
router.post('/', async (req: Request, res: Response) => {
	let mid = req.body.materialId;
	let material = await Material.findByPk(mid);
	if (!material) {
		res.status(404).send();
		return;
	}

	let spool = new Spool({
		materialId: mid,
		fullWeight: req.body.fullWeight || 0,
		emptyWeight: req.body.emptyWeight || 0,
		currentWeight: req.body.currentWeight || 0,
	});
	await spool.save();

	res.send(spool);
});

// update spool
router.put('/', async (req: Request, res: Response) => {
	let spoolId = req.body.id;

	let spool = await Spool.findByPk(spoolId);
	if (!spool) {
		res.status(404).send();
		return;
	}

	spool.setAttributes(req.body);
	await spool.save({
		fields: ['fullWeight', 'emptyWeight', 'currentWeight'],
	});

	res.send(spool);
});

export default router;
