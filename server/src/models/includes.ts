import { FilamentType } from './filamentType';
import { Vendor } from './vendor';

/** What a color is a color of, as in FilamentColorDetailSchema. */
export const colorType = {
	model: FilamentType,
	as: 'type',
	include: [{ model: Vendor, as: 'vendor' }],
};
