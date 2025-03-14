import Conf from 'conf';

export const config = new Conf({
	configName: 'settings',
	defaults: {
		costFactors: {
			jobSetupCost: 250,
			plateFixCost: 50,
			colorFixCost: 50,
			minutePrintCost: 2,
		},
	},
	cwd: './config', // This would save the file in ./config/settings.json
});
