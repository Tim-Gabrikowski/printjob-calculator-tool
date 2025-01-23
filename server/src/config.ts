import Conf from 'conf';

export const config = new Conf({
	configName: 'settings',
	defaults: {
		costFactors: {
			jobSetupCost: 500,
			plateFixCost: 100,
			colorFixCost: 100,
			minutePrintCost: 2,
		},
	},
	cwd: './config', // This would save the file in ./config/settings.json
});
