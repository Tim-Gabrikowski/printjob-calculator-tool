import { JobStates } from './enums';

export interface IJob {
	id?: string;
	name: string;
	recipient: string;
	status: JobStates;
	fileId?: string;
	buildplates?: IBuildplate[];
	precalculatedPrice?: number;
}
export interface IBuildplate {
	id?: string;
	description: string | null;
	extraInformation: string | null;
	count: number;
	printTime: number;
	totalMaterial: number;
	materials?: IMaterial[];
	job?: IJob;
}
export interface IMaterial {
	id?: string;
	vendor: string;
	type: string;
	colorName: string;
	colorHex: string;
	centsPerGram: number;
}
