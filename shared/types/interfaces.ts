import { JobStates } from './enums.js';

export interface IJob {
	id?: string;
	name: string;
	recipient: string;
	status: JobStates;
	fileId?: string;
	buildplates?: IBuildplate[];
	estimatedCost?: number;
	costCalculation?: IJobCostCalculation;
}
export interface IBuildplate {
	id?: string;
	name: string;
	description: string | null;
	count: number;
	printed: number;
	printTime: number;
	materials?: IMaterial[];
	job?: IJob;
	costCalculation?: IPlateCostCalculation;
}
export interface IMaterial {
	id?: string;
	vendor: string;
	type: string;
	colorName: string;
	colorHex: string;
	centsPerKilo: number;
	buildplateMaterial?: IBuildplateMaterial;
	spools?: ISpool[];
}
export interface ISpool {
	id?: number;
	material?: IMaterial;
	fullWeight: number;
	emptyWeight: number;
	currentWeight: number;
	materialId: string;
}
export interface IBuildplateMaterial {
	id?: string;
	buildplateId: string;
	materialId: string;
	amount: number;
}
export interface IPlateCostCalculation {
	plateId: string;
	materialCost: number;
	timeCost: number;
	plateFixCost: number;
	totalPlateCost: number;
	printAmount: number;
	totalPrintCost: number;
}
export interface IJobCostCalculation {
	jobId: string;
	jobSetupCost: number;
	colorsCount: number;
	costPerColor: number;
	colorCostTotal: number;
	setupCostTotal: number;
	printCostTotal: number;
	totalJobCost: number;
	plates?: IPlateCostCalculation[];
}
