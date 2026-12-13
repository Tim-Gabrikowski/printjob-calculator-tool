import { Component, EventEmitter, Input, OnInit, Output, ChangeDetectionStrategy } from '@angular/core';
import { FormControl, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import type {
	Buildplate,
	BuildplateWithColors,
	CatalogVendor,
	PlateColor,
} from '@printjob/shared';
import { MatIcon } from '@angular/material/icon';
import { ApiService } from 'src/app/services/api/api.service';
import { ColorSelectComponent } from '../color-select/color-select.component';

/** A color selected in the editor together with its amount control. */
interface SelectedColor {
	id: string;
	name: string;
	hex: string;
	type: string;
	vendor: string;
	f: FormControl<number | null>;
}

@Component({
	selector: 'app-buildplate-editor',
	templateUrl: './buildplate-editor.component.html',
	styleUrls: ['./buildplate-editor.component.css'],
	changeDetection: ChangeDetectionStrategy.Eager,
	imports: [ReactiveFormsModule, ColorSelectComponent, MatIcon]
})
export class BuildplateEditorComponent implements OnInit {
	@Output() onClose: EventEmitter<any> = new EventEmitter<any>();
	@Output() onSaved: EventEmitter<Buildplate> =
		new EventEmitter<Buildplate>();

	@Input() plate: BuildplateWithColors | null = null;
	@Input() jobId: string = '';

	newPlate: boolean = true;

	catalog: CatalogVendor[] = [];
	selectedColors: SelectedColor[] = [];
	selectedIds: string[] = [];
	/** Assignments as loaded, to diff against on save. */
	buildplateColors: PlateColor[] = [];

	heading: string = '';

	constructor(private api: ApiService) {}

	plateForm: FormGroup = new FormGroup({
		name: new FormControl<string>('', {
			validators: [Validators.required, Validators.minLength(1)],
		}),
		description: new FormControl<string>('', {
			validators: [Validators.required, Validators.minLength(1)],
		}),
		count: new FormControl<number>(1, {
			validators: [Validators.required, Validators.min(1)],
		}),
		printed: new FormControl<number>(0, {
			validators: [Validators.required, Validators.min(0)],
		}),
		printTime: new FormControl<number>(1, {
			validators: [Validators.required, Validators.min(1)],
		}),
	});

	async ngOnInit() {
		if (this.plate) {
			this.newPlate = false;
			this.plateForm.setValue({
				name: this.plate.name,
				description: this.plate.description,
				count: this.plate.count,
				printed: this.plate.printed,
				printTime: this.plate.printTime,
			});
			this.selectedColors = this.plate.colors.map((c) => ({
				id: c.id,
				name: c.name,
				hex: c.hex,
				type: c.type.name,
				vendor: c.type.vendor.name,
				f: new FormControl<number | null>(c.buildplateColor.amount, [
					Validators.required,
					Validators.min(1),
				]),
			}));
			//copy the list to avoid modifying the original
			this.buildplateColors = [...this.plate.colors];
			this.selectedIds = this.selectedColors.map((c) => c.id);
		}
		this.setHeading();
		this.catalog = await this.api.getCatalog();
	}

	setHeading() {
		this.heading = this.newPlate
			? $localize`New Plate`
			: $localize`Edit Plate`;
	}

	async onSubmit() {
		if (!this.plateForm.valid) return;

		// text inputs deliver strings once edited; the API expects integers
		const values = this.plateForm.value;
		const fields = {
			name: values.name,
			description: values.description,
			count: Number(values.count),
			printed: Number(values.printed),
			printTime: Number(values.printTime),
		};
		const plate =
			this.plate === null
				? await this.api.createPlate({ ...fields, jobId: this.jobId })
				: await this.api.updatePlate(this.plate.id, fields);

		// one action per selected color: amount 0 removes it, otherwise
		// it is assigned (new) or its amount is updated (changed)
		for (const selected of this.selectedColors) {
			const original = this.buildplateColors.find(
				(bc) => bc.id === selected.id
			);
			const amount = selected.f.value || 1;

			if (selected.f.value === 0) {
				if (original) {
					await this.api.unassignColor(plate.id, selected.id);
				}
			} else if (!original) {
				await this.api.assignColor(plate.id, selected.id, amount);
			} else if (original.buildplateColor.amount !== selected.f.value) {
				await this.api.updateAssignment(plate.id, selected.id, amount);
			}
		}
		this.onSaved.emit(plate);
	}
	onCancel() {
		this.onClose.emit();
	}
	onReset() {}

	addColor(colorId: string | null) {
		for (const vendor of this.catalog) {
			for (const type of vendor.types) {
				const color = type.colors.find((c) => c.id === colorId);
				if (!color) continue;
				this.selectedColors.push({
					id: color.id,
					name: color.name,
					hex: color.hex,
					type: type.name,
					vendor: vendor.name,
					f: new FormControl<number | null>(1),
				});
				this.selectedIds = this.selectedColors.map((c) => c.id);
			}
		}
	}
}
