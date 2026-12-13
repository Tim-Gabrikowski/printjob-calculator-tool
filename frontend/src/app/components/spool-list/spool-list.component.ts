import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { MatIcon } from '@angular/material/icon';
import {
	SpoolForms,
	type CatalogVendor,
	type SpoolDetail,
} from '@printjob/shared';
import { ApiService } from 'src/app/services/api/api.service';
import { CentsConverter } from '../../pipes/CentsConverter/centsConverter.pipe';
import { SpoolFormPopupComponent } from '../spool-form-popup/spool-form-popup.component';
import {
	groupSpools,
	remainingGrams,
	remainingPercent,
	spoolSize,
	type SpoolFilter,
	type VendorGroup,
} from './spool-groups';

/** The inventory: every spool, grouped by vendor and filament type. */
@Component({
	selector: 'app-spool-list',
	templateUrl: './spool-list.component.html',
	styleUrls: ['./spool-list.component.css', './spool-list-toolbar.css'],
	changeDetection: ChangeDetectionStrategy.Eager,
	imports: [CurrencyPipe, CentsConverter, MatIcon, SpoolFormPopupComponent],
})
export class SpoolListComponent implements OnInit {
	readonly forms = SpoolForms;
	readonly grams = remainingGrams;
	readonly percent = remainingPercent;
	readonly size = spoolSize;

	spools: SpoolDetail[] = [];
	catalog: CatalogVendor[] = [];
	loaded = false;

	filter: SpoolFilter = {
		search: '',
		vendorId: '',
		typeId: '',
		hideEmpty: false,
		sort: 'color',
	};
	groups: VendorGroup[] = [];
	/** Ids of the collapsed vendor and type groups. */
	collapsed = new Set<string>();

	/** What the filter dropdowns offer: only what is in stock. */
	vendorOptions: { id: string; name: string }[] = [];
	typeOptions: { id: string; name: string }[] = [];

	/** The popup is open: for a new spool (null) or an existing one. */
	editing: SpoolDetail | null | undefined = undefined;

	constructor(private api: ApiService) {}

	async ngOnInit(): Promise<void> {
		[this.catalog] = await Promise.all([
			this.api.getCatalog(),
			this.load(),
		]);
	}

	async load() {
		this.spools = await this.api.getSpools();
		this.loaded = true;
		this.update();
	}

	setFilter(change: Partial<SpoolFilter>) {
		// a type of another vendor would hide everything
		if (change.vendorId !== undefined) change = { typeId: '', ...change };
		this.filter = { ...this.filter, ...change };
		this.update();
	}

	private update() {
		const all = groupSpools(this.spools, {
			...this.filter,
			search: '',
			vendorId: '',
			typeId: '',
			hideEmpty: false,
		});
		this.vendorOptions = all;
		this.typeOptions = all
			.filter((v) => !this.filter.vendorId || v.id === this.filter.vendorId)
			.flatMap((v) =>
				v.types.map((t) => ({ id: t.id, name: `${t.name} (${v.name})` }))
			);
		this.groups = groupSpools(this.spools, this.filter);
	}

	toggle(id: string) {
		if (!this.collapsed.delete(id)) this.collapsed.add(id);
	}

	async onOpened(spool: SpoolDetail) {
		await this.api.updateSpool(spool.id, { opened: true });
		await this.load();
	}

	async onMount(spool: SpoolDetail) {
		await this.api.mountSpool(spool.id);
		await this.load();
	}

	async onDelete(spool: SpoolDetail) {
		if (!confirm($localize`Delete spool ${spool.id}?`)) return;
		await this.api.deleteSpool(spool.id);
		await this.load();
	}

	async onSaved() {
		this.editing = undefined;
		await this.load();
	}
}
