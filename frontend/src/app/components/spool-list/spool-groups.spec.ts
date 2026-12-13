import type { SpoolDetail } from '@printjob/shared';
import {
	groupSpools,
	remainingGrams,
	remainingPercent,
	spoolSize,
	type SpoolFilter,
} from './spool-groups';

const all: SpoolFilter = {
	search: '',
	vendorId: '',
	typeId: '',
	hideEmpty: false,
	sort: 'color',
};

function spool(
	id: number,
	vendor: string,
	type: string,
	color: string,
	currentWeight: number
): SpoolDetail {
	return {
		id,
		emptyWeight: 250,
		fullWeight: 1250,
		currentWeight,
		location: id === 1 ? 'Shelf B' : null,
		color: {
			name: color,
			typeId: vendor + type,
			type: {
				id: vendor + type,
				name: type,
				vendorId: vendor,
				vendor: { id: vendor, name: vendor },
			},
		},
	} as SpoolDetail;
}

const spools = [
	spool(1, 'Bambu', 'PLA', 'Red', 750),
	spool(2, 'Bambu', 'PLA', 'Black', 250),
	spool(3, 'Bambu', 'PETG', 'Black', 1250),
	spool(4, 'Acme', 'PLA', 'White', 450),
];

const ids = (filter: Partial<SpoolFilter>) =>
	groupSpools(spools, { ...all, ...filter })
		.flatMap((vendor) => vendor.types)
		.flatMap((type) => type.spools)
		.map((s) => s.id);

describe('spool groups', () => {
	it('computes the filament left on a spool', () => {
		expect(remainingGrams(spools[0])).toBe(500);
		expect(remainingPercent(spools[0])).toBe(50);
		expect(spoolSize(spools[0])).toBe(1000);
		expect(remainingGrams({ ...spools[0], currentWeight: 100 })).toBe(0);
		expect(remainingPercent({ ...spools[0], fullWeight: 250 })).toBe(0);
	});

	it('groups by vendor and type with totals', () => {
		const groups = groupSpools(spools, all);
		expect(groups.map((v) => [v.name, v.count, v.grams])).toEqual([
			['Acme', 1, 200],
			['Bambu', 3, 1500],
		]);
		expect(groups[1].types.map((t) => t.name)).toEqual(['PETG', 'PLA']);
		expect(ids({})).toEqual([4, 3, 2, 1]);
	});

	it('searches all words, including the location', () => {
		expect(ids({ search: 'bambu black' })).toEqual([3, 2]);
		expect(ids({ search: 'shelf b' })).toEqual([1]);
	});

	it('filters and sorts', () => {
		expect(ids({ vendorId: 'Bambu', hideEmpty: true })).toEqual([3, 1]);
		expect(ids({ typeId: 'BambuPLA', sort: 'remaining' })).toEqual([2, 1]);
	});
});
