import * as z from 'zod';
import { BuildplateSchema } from './buildplate.js';
import { BuildplateMaterialSchema } from './buildplateMaterial.js';
import {
	JobCostCalculationSchema,
	PlateCostCalculationSchema,
} from './costCalculation.js';
import { FilamentColorSchema } from './filamentColor.js';
import { FilamentTypeSchema } from './filamentType.js';
import { JobSchema } from './job.js';
import { MaterialSchema } from './material.js';
import { SpoolSchema } from './spool.js';
import { VendorSchema } from './vendor.js';

// Entities together with the associations an endpoint includes. Each shape
// is explicit, so there are no optional relation fields and no cycles.

/** A material as included through a plate, with its join row. */
export const PlateMaterialSchema = MaterialSchema.extend({
	buildplateMaterial: BuildplateMaterialSchema,
});

/** A color together with what it is a color of. */
export const FilamentColorDetailSchema = FilamentColorSchema.extend({
	type: FilamentTypeSchema.extend({ vendor: VendorSchema }),
});

export const SpoolDetailSchema = SpoolSchema.extend({
	color: FilamentColorDetailSchema,
});

export const BuildplateWithMaterialsSchema = BuildplateSchema.extend({
	materials: z.array(PlateMaterialSchema),
});

export const BuildplateDetailSchema = BuildplateWithMaterialsSchema.extend({
	job: JobSchema.nullable(),
	costCalculation: PlateCostCalculationSchema,
});

export const JobWithPlatesSchema = JobSchema.extend({
	buildplates: z.array(BuildplateSchema),
});

export const JobDetailPlateSchema = BuildplateWithMaterialsSchema.extend({
	costCalculation: PlateCostCalculationSchema,
});

export const JobDetailSchema = JobSchema.extend({
	buildplates: z.array(JobDetailPlateSchema),
	costCalculation: JobCostCalculationSchema,
});

/** A vendor with everything it offers, as used by the dropdowns. */
export const CatalogVendorSchema = VendorSchema.extend({
	types: z.array(
		FilamentTypeSchema.extend({
			colors: z.array(FilamentColorSchema),
		})
	),
});

export type CatalogVendor = z.output<typeof CatalogVendorSchema>;
export type CatalogType = CatalogVendor['types'][number];
export type PlateMaterial = z.output<typeof PlateMaterialSchema>;
export type FilamentColorDetail = z.output<typeof FilamentColorDetailSchema>;
export type SpoolDetail = z.output<typeof SpoolDetailSchema>;
export type BuildplateWithMaterials = z.output<
	typeof BuildplateWithMaterialsSchema
>;
export type BuildplateDetail = z.output<typeof BuildplateDetailSchema>;
export type JobWithPlates = z.output<typeof JobWithPlatesSchema>;
export type JobDetailPlate = z.output<typeof JobDetailPlateSchema>;
export type JobDetail = z.output<typeof JobDetailSchema>;
