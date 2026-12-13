import {
	ChangeDetectionStrategy,
	Component,
	EventEmitter,
	Input,
	OnChanges,
	Output,
	ViewChild,
} from '@angular/core';
import { MatSelect, MatSelectModule } from '@angular/material/select';
import type { CatalogType, CatalogVendor } from '@printjob/shared';

/**
 * Picks a filament color in three steps: vendor, type, color. Each list only
 * holds what exists under the choice before it.
 */
@Component({
	selector: 'app-color-select',
	templateUrl: './color-select.component.html',
	styleUrls: ['./color-select.component.css'],
	changeDetection: ChangeDetectionStrategy.Eager,
	imports: [MatSelectModule],
})
export class ColorSelectComponent implements OnChanges {
	@Input() catalog: CatalogVendor[] = [];
	@Input() colorId: string | null = null;
	/** Colors that are not offered. */
	@Input() excludedIds: string[] = [];
	@Output() colorIdChange = new EventEmitter<string | null>();

	@ViewChild('colorList') private colorList?: MatSelect;

	vendorId: string | null = null;
	typeId: string | null = null;

	ngOnChanges() {
		if (this.colorId) {
			for (const vendor of this.catalog) {
				for (const type of vendor.types) {
					if (type.colors.some((c) => c.id === this.colorId)) {
						this.vendorId = vendor.id;
						this.typeId = type.id;
						return;
					}
				}
			}
		} else if (!this.vendorId && this.vendors.length === 1) {
			this.vendorId = this.vendors[0].id;
		}
	}

	// discontinued entries are only offered while they are selected
	get vendors(): CatalogVendor[] {
		return this.catalog.filter(
			(v) => !v.discontinued || v.id === this.vendorId
		);
	}
	get types(): CatalogType[] {
		const vendor = this.catalog.find((v) => v.id === this.vendorId);
		return (vendor?.types ?? []).filter(
			(t) => !t.discontinued || t.id === this.typeId
		);
	}
	get colors(): CatalogType['colors'] {
		const type = this.types.find((t) => t.id === this.typeId);
		return (type?.colors ?? []).filter(
			(c) =>
				c.id === this.colorId ||
				(!c.discontinued && !this.excludedIds.includes(c.id))
		);
	}
	get selectedHex(): string | null {
		return this.colors.find((c) => c.id === this.colorId)?.hex ?? null;
	}

	onVendor(id: string) {
		this.vendorId = id;
		this.typeId = null;
		this.select(null);
	}
	onType(id: string) {
		this.typeId = id;
		this.select(null);
	}
	select(id: string | null) {
		this.colorId = id;
		this.colorIdChange.emit(id);
	}
	/** Empties the color, keeping vendor and type for the next pick. */
	clear() {
		this.colorId = null;
		if (this.colorList) this.colorList.value = null;
	}
}
