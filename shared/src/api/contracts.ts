import * as z from 'zod';
import { SpoolIdSchema, UuidSchema } from '../common.js';
import {
	BuildplateCreateSchema,
	BuildplateSchema,
	BuildplateUpdateSchema,
} from '../entities/buildplate.js';
import { MaterialAmountSchema } from '../entities/buildplateMaterial.js';
import {
	BuildplateDetailSchema,
	BuildplateWithMaterialsSchema,
	CatalogVendorSchema,
	JobDetailSchema,
	JobWithPlatesSchema,
	SpoolDetailSchema,
} from '../entities/composites.js';
import {
	JobCreateSchema,
	JobSchema,
	JobUpdateSchema,
} from '../entities/job.js';
import {
	MaterialCreateSchema,
	MaterialSchema,
	MaterialUpdateSchema,
} from '../entities/material.js';
import {
	SpoolCreateSchema,
	SpoolMountSchema,
	SpoolUpdateSchema,
} from '../entities/spool.js';
import { contract, type Contract } from './contract.js';

export const IdParamsSchema = z.object({ id: UuidSchema });
/** Path params are strings; spool ids are integers. */
export const SpoolIdParamsSchema = z.object({
	id: z.coerce.number().pipe(SpoolIdSchema),
});
export const PlateMaterialParamsSchema = z.object({
	id: UuidSchema,
	materialId: UuidSchema,
});

/** All endpoints of the REST API, shared by server and frontend. */
export const contracts = {
	catalog: {
		get: contract({
			method: 'GET',
			path: '/catalog',
			response: z.array(CatalogVendorSchema),
		}),
	},
	jobs: {
		list: contract({
			method: 'GET',
			path: '/jobs',
			response: z.array(JobWithPlatesSchema),
		}),
		get: contract({
			method: 'GET',
			path: '/jobs/:id',
			params: IdParamsSchema,
			response: JobDetailSchema,
		}),
		create: contract({
			method: 'POST',
			path: '/jobs',
			body: JobCreateSchema,
			response: JobSchema,
		}),
		update: contract({
			method: 'PATCH',
			path: '/jobs/:id',
			params: IdParamsSchema,
			body: JobUpdateSchema,
			response: JobDetailSchema,
		}),
		remove: contract({
			method: 'DELETE',
			path: '/jobs/:id',
			params: IdParamsSchema,
			response: null,
		}),
	},
	plates: {
		list: contract({
			method: 'GET',
			path: '/plates',
			response: z.array(BuildplateSchema),
		}),
		get: contract({
			method: 'GET',
			path: '/plates/:id',
			params: IdParamsSchema,
			response: BuildplateDetailSchema,
		}),
		create: contract({
			method: 'POST',
			path: '/plates',
			body: BuildplateCreateSchema,
			response: BuildplateSchema,
		}),
		update: contract({
			method: 'PATCH',
			path: '/plates/:id',
			params: IdParamsSchema,
			body: BuildplateUpdateSchema,
			response: BuildplateSchema,
		}),
		remove: contract({
			method: 'DELETE',
			path: '/plates/:id',
			params: IdParamsSchema,
			response: null,
		}),
		addMaterial: contract({
			method: 'POST',
			path: '/plates/:id/materials/:materialId',
			params: PlateMaterialParamsSchema,
			body: MaterialAmountSchema,
			response: BuildplateWithMaterialsSchema,
		}),
		updateMaterial: contract({
			method: 'PATCH',
			path: '/plates/:id/materials/:materialId',
			params: PlateMaterialParamsSchema,
			body: MaterialAmountSchema,
			response: BuildplateWithMaterialsSchema,
		}),
		removeMaterial: contract({
			method: 'DELETE',
			path: '/plates/:id/materials/:materialId',
			params: PlateMaterialParamsSchema,
			response: null,
		}),
	},
	materials: {
		list: contract({
			method: 'GET',
			path: '/materials',
			response: z.array(MaterialSchema),
		}),
		get: contract({
			method: 'GET',
			path: '/materials/:id',
			params: IdParamsSchema,
			response: MaterialSchema,
		}),
		create: contract({
			method: 'POST',
			path: '/materials',
			body: MaterialCreateSchema,
			response: MaterialSchema,
		}),
		update: contract({
			method: 'PATCH',
			path: '/materials/:id',
			params: IdParamsSchema,
			body: MaterialUpdateSchema,
			response: MaterialSchema,
		}),
		remove: contract({
			method: 'DELETE',
			path: '/materials/:id',
			params: IdParamsSchema,
			response: null,
		}),
	},
	spools: {
		list: contract({
			method: 'GET',
			path: '/spools',
			response: z.array(SpoolDetailSchema),
		}),
		get: contract({
			method: 'GET',
			path: '/spools/:id',
			params: SpoolIdParamsSchema,
			response: SpoolDetailSchema,
		}),
		create: contract({
			method: 'POST',
			path: '/spools',
			body: SpoolCreateSchema,
			response: z.array(SpoolDetailSchema),
		}),
		update: contract({
			method: 'PATCH',
			path: '/spools/:id',
			params: SpoolIdParamsSchema,
			body: SpoolUpdateSchema,
			response: SpoolDetailSchema,
		}),
		mount: contract({
			method: 'POST',
			path: '/spools/:id/mount',
			params: SpoolIdParamsSchema,
			body: SpoolMountSchema,
			response: SpoolDetailSchema,
		}),
		remove: contract({
			method: 'DELETE',
			path: '/spools/:id',
			params: SpoolIdParamsSchema,
			response: null,
		}),
	},
} as const satisfies Record<string, Record<string, Contract>>;

export type Contracts = typeof contracts;
