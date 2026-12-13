import type {
	JobCostCalculation,
	PlateCostCalculation,
} from '@printjob/shared';
import { Buildplate, FilamentColor, Job, Spool } from '@models';
import { colorType } from '@models/includes';
import { config } from '@/config';

/**
 * Price of one gram of a color in cents: price per spool divided by the
 * filament on a full spool. Averaged over the spools of the color that have a
 * price, otherwise taken from the list price of a spool in the catalog.
 */
function centsPerGram(color: FilamentColor): number {
	let cents = 0;
	let grams = 0;
	for (const spool of color.spools ?? []) {
		const net = spool.fullWeight - spool.emptyWeight;
		if (spool.priceCents === null || net <= 0) continue;
		cents += spool.priceCents;
		grams += net;
	}
	if (grams > 0) return cents / grams;
	return color.type!.spoolPriceCents / color.type!.netWeight;
}

export async function calculateBuildplatePrice(
	plate: Buildplate
): Promise<PlateCostCalculation> {
	await plate.reload({
		include: [
			{
				model: FilamentColor,
				as: 'colors',
				include: [colorType, { model: Spool, as: 'spools' }],
			},
			{ model: Job, as: 'job' },
		],
	});
	let matCost = 0;
	for (const color of plate.colors ?? []) {
		matCost += centsPerGram(color) * color.buildplateColor!.amount;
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
		include: [{ model: Buildplate, as: 'buildplates' }],
	});
	let jobSetupCost = config.get('costFactors').jobSetupCost;
	let costPerColor = config.get('costFactors').colorFixCost;

	let colors = new Set();
	let totalPrintCost = 0;

	for (let i = 0; i < job.buildplates!.length; i++) {
		const plate = job.buildplates![i];
		// loads the colors of the plate as well
		let plateCost = await plate.calculateCost();
		totalPrintCost += plateCost.totalPrintCost;
		for (const color of plate.colors!) {
			colors.add(color.id);
		}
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
