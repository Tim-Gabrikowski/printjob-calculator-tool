import type {
	JobCostCalculation,
	PlateCostCalculation,
} from '@printjob/shared';
import { Buildplate, BuildplateMaterial, Job, Material } from '@models';
import { config } from '@/config';

export async function calculateBuildplatePrice(
	plate: Buildplate
): Promise<PlateCostCalculation> {
	await plate.reload({
		include: [
			{ model: Material, as: 'materials' },
			{ model: Job, as: 'job' },
		],
	});
	let matCost = 0;
	if (plate.materials) {
		for (let i = 0; i < plate.materials!.length; i++) {
			const mat = plate.materials![i];
			matCost +=
				(mat.centsPerKilo / 1000) * mat.buildplateMaterial!.amount;
		}
	}

	let timeCost = plate.printTime * config.get('costFactors').minutePrintCost;

	let plateFixCost = config.get('costFactors').plateFixCost;

	let totalPlateCost = matCost + timeCost + plateFixCost;

	let cost: PlateCostCalculation = {
		plateId: plate.id!,
		materialCost: matCost,
		timeCost: timeCost,
		plateFixCost: plateFixCost,
		totalPlateCost: totalPlateCost,
		printAmount: plate.count,
		totalPrintCost: totalPlateCost * plate.count,
	};
	return cost;
}

export async function calculateJobPrice(
	job: Job
): Promise<JobCostCalculation> {
	await job.reload({
		include: [
			{
				model: Buildplate,
				as: 'buildplates',
				include: [{ model: Material, as: 'materials' }],
			},
		],
	});
	let jobSetupCost = config.get('costFactors').jobSetupCost;
	let costPerColor = config.get('costFactors').colorFixCost;

	let colors = new Set();
	let totalPrintCost = 0;

	for (let i = 0; i < job.buildplates!.length; i++) {
		const plate = job.buildplates![i];
		for (let p = 0; p < plate.materials!.length; p++) {
			const mat = plate.materials![p];
			colors.add(mat.id);
		}
		let plateCost = await plate.calculateCost();
		totalPrintCost += plateCost.totalPrintCost;
	}

	let colorsCount = colors.size;
	let totalSetupCost = jobSetupCost + colorsCount * costPerColor;

	let cost: JobCostCalculation = {
		jobId: job.id!,
		jobSetupCost: jobSetupCost,
		colorsCount: colorsCount,
		costPerColor: costPerColor,
		colorCostTotal: colorsCount * costPerColor,
		setupCostTotal: totalSetupCost,
		printCostTotal: totalPrintCost,
		totalJobCost: totalPrintCost + totalSetupCost,
		plates: job.buildplates!.map((p) => p.costCalculation!),
	};
	return cost;
}
