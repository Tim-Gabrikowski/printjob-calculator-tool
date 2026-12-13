import { Router } from 'express';
import { contracts } from '@printjob/shared';
import { FilamentColor, FilamentType, Vendor } from '@models';
import { route } from '@/http/route';

const router: Router = Router();
const api = contracts.catalog;

const types = { model: FilamentType, as: 'types' };
const colors = { model: FilamentColor, as: 'colors' };

// vendors with their filament types and colors, sorted by name
route(router, api.get, async () =>
	Vendor.findAll({
		include: [{ ...types, include: [colors] }],
		order: [
			['name', 'ASC'],
			[types, 'name', 'ASC'],
			[types, colors, 'name', 'ASC'],
		],
	})
);

export default router;
