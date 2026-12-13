import {
	ChangeDetectionStrategy,
	Component,
	EventEmitter,
	Input,
	OnInit,
	Output,
} from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { MatIcon } from '@angular/material/icon';
import {
	FormControl,
	FormGroup,
	ReactiveFormsModule,
	Validators,
} from '@angular/forms';
import {
	SpoolForms,
	type CatalogType,
	type CatalogVendor,
	type SpoolDetail,
} from '@printjob/shared';
import { CentsConverter } from 'src/app/pipes/CentsConverter/centsConverter.pipe';
import { ApiService } from 'src/app/services/api/api.service';
import { ColorSelectComponent } from '../color-select/color-select.component';

const weight = () =>
	new FormControl<number | null>(null, {
		validators: [Validators.required, Validators.min(0)],
	});

const toEuros = (cents: number | null) => (cents === null ? null : cents / 100);

/** Adds new spools, or edits one if `spool` is set. */
@Component({
	selector: 'app-spool-form-popup',
	templateUrl: './spool-form-popup.component.html',
	styleUrls: ['./spool-form-popup.component.css'],
	changeDetection: ChangeDetectionStrategy.Eager,
	imports: [
		ReactiveFormsModule,
		ColorSelectComponent,
		CurrencyPipe,
		CentsConverter,
		MatIcon,
	],
})
export class SpoolFormPopupComponent implements OnInit {
	@Input() catalog: CatalogVendor[] = [];
	@Input() spool: SpoolDetail | null = null;
	@Output() onClose = new EventEmitter<void>();
	@Output() onSaved = new EventEmitter<void>();

	readonly forms = SpoolForms;
	colorId: string | null = null;
	saving = false;

	spoolForm = new FormGroup({
		form: new FormControl<SpoolForms>(SpoolForms.SPOOL, { nonNullable: true }),
		opened: new FormControl<boolean>(false, { nonNullable: true }),
		emptyWeight: weight(),
		fullWeight: weight(),
		currentWeight: weight(),
		/** In euros; the API expects cents. */
		price: new FormControl<number | null>(null, [Validators.min(0)]),
		location: new FormControl<string>('', { nonNullable: true }),
		quantity: new FormControl<number>(1, {
			nonNullable: true,
			validators: [
				Validators.required,
				Validators.min(1),
				Validators.max(100),
			],
		}),
	});

	constructor(private api: ApiService) {}

	ngOnInit() {
		if (!this.spool) return;
		this.colorId = this.spool.colorId;
		const { priceCents, location } = this.spool;
		this.spoolForm.patchValue({
			form: this.spool.form,
			opened: this.spool.opened,
			emptyWeight: this.spool.emptyWeight,
			fullWeight: this.spool.fullWeight,
			currentWeight: this.spool.currentWeight,
			price: toEuros(priceCents),
			location: location ?? '',
		});
	}

	private get type(): CatalogType | undefined {
		return this.catalog
			.flatMap((v) => v.types)
			.find((t) => t.colors.some((c) => c.id === this.colorId));
	}

	onColor(colorId: string | null) {
		this.colorId = colorId;
		this.prefill();
	}

	/**
	 * Fills weights and price of a new spool from the catalog. An existing
	 * spool keeps what was stored for it.
	 */
	prefill() {
		const type = this.type;
		if (this.spool || !type) return;

		const emptyWeight =
			this.spoolForm.controls.form.value === SpoolForms.REFILL
				? type.refillWeight
				: type.spoolWeight;
		this.spoolForm.patchValue({
			emptyWeight,
			fullWeight: emptyWeight + type.netWeight,
			currentWeight: emptyWeight + type.netWeight,
			price: toEuros(this.listPrices.normal),
		});
	}

	/** List prices of the chosen type, for a spool or a refill. */
	get listPrices(): { normal: number | null; bulk: number | null } {
		const type = this.type;
		const refill = this.spoolForm.controls.form.value === SpoolForms.REFILL;
		return {
			normal: (refill ? type?.refillPriceCents : type?.spoolPriceCents) ?? null,
			bulk:
				(refill ? type?.refillBulkPriceCents : type?.spoolBulkPriceCents) ??
				null,
		};
	}

	usePrice(cents: number) {
		this.spoolForm.controls.price.setValue(toEuros(cents));
	}

	get valid(): boolean {
		return this.colorId !== null && this.spoolForm.valid;
	}

	async onSubmit() {
		if (!this.valid || this.saving) return;

		const value = this.spoolForm.getRawValue();
		const fields = {
			colorId: this.colorId!,
			form: value.form,
			opened: value.opened,
			emptyWeight: value.emptyWeight!,
			fullWeight: value.fullWeight!,
			currentWeight: value.currentWeight!,
			priceCents:
				value.price === null ? null : Math.round(value.price * 100),
			location: value.location.trim() || null,
		};

		this.saving = true;
		try {
			if (this.spool) {
				await this.api.updateSpool(this.spool.id, fields);
			} else {
				await this.api.createSpools({ ...fields, quantity: value.quantity });
			}
			this.onSaved.emit();
		} finally {
			this.saving = false;
		}
	}
}
