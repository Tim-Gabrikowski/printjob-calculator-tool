import { Router, Request, Response } from 'express';
import { Material } from '@models';
const router: Router = Router();

router.get('/', async (req: Request, res: Response) => {
	let materials = await Material.findAll();
	res.send(materials);
});
router.get('/:id', async (req: Request, res: Response) => {
	let id = req.params.id;
	let material = await Material.findByPk(id);

	if (!material) return res.status(404).send();

	res.send(material);
});
router.post('/', async (req: Request, res: Response) => {
	let material = new Material({
		vendor: req.body.vendor,
		type: req.body.type,
		colorName: req.body.colorName,
		colorHex: req.body.colorHex,
		centsPerGram: req.body.centsPerGram,
	});
	await material.save();

	res.send(material);
});
router.put('/', async (req: Request, res: Response) => {
	let id = req.body.id;
	let material = await Material.findByPk(id);

	if (!material) return res.status(404).send();

	material.setAttributes(req.body);
	await material.save({
		fields: ['vendor', 'type', 'colorName', 'colorHex', 'centsPerGram'],
	});
	res.send(material);
});
router.delete('/:id', async (req: Request, res: Response) => {
	let id = req.params.id;
	let material = await Material.findByPk(id);
	if (!material) return res.status(404).send();
	await material.destroy();
	res.status(200).send();
});

export default router;
