import { Component, EventEmitter, Input, OnInit, Output, ChangeDetectionStrategy } from '@angular/core';
import { FormControl, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import type {
	Buildplate,
	BuildplateWithMaterials,
	Material,
	PlateMaterial,
} from '@printjob/shared';
import { ApiService } from 'src/app/services/api/api.service';
import { MatIcon } from '@angular/material/icon';

/** A material selected in the editor together with its amount control. */
interface SelectedMaterial {
	m: Material;
	f: FormControl<number | null>;
}

@Component({
	selector: 'app-buildplate-editor',
	templateUrl: './buildplate-editor.component.html',
	styleUrls: ['./buildplate-editor.component.css'],
	changeDetection: ChangeDetectionStrategy.Eager,
	imports: [ReactiveFormsModule, MatIcon]
})
export class BuildplateEditorComponent implements OnInit {
	@Output() onClose: EventEmitter<any> = new EventEmitter<any>();
	@Output() onSaved: EventEmitter<Buildplate> =
		new EventEmitter<Buildplate>();

	@Input() plate: BuildplateWithMaterials | null = null;
	@Input() jobId: string = '';

	newPlate: boolean = true;

	allMaterials: Material[] = [];
	selectableMaterials: Material[] = [];
	selectedMaterials: SelectedMaterial[] = [];
	/** Assignments as loaded, to diff against on save. */
	buildplateMaterials: PlateMaterial[] = [];

	materialControl = new FormControl<string>('', [Validators.required]);
	amountControl = new FormControl<number | null>(1, {
		validators: [Validators.required, Validators.min(1)],
	});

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
		this.allMaterials = await this.api.getMaterials();

		if (this.plate) {
			this.newPlate = false;
			this.plateForm.setValue({
				name: this.plate.name,
				description: this.plate.description,
				count: this.plate.count,
				printed: this.plate.printed,
				printTime: this.plate.printTime,
			});
			this.selectedMaterials = this.plate.materials.map((m) => ({
				m: m,
				f: new FormControl<number | null>(m.buildplateMaterial.amount, [
					Validators.required,
					Validators.min(1),
				]),
			}));
			//copy the list to avoid modifying the original
			this.buildplateMaterials = [...this.plate.materials];
		}
		this.selectableMaterials = this.allMaterials.filter(
			(m) => !this.selectedMaterials.find((sm) => sm.m.id === m.id)
		);
		this.setHeading();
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

		// one action per selected material: amount 0 removes it, otherwise
		// it is assigned (new) or its amount is updated (changed)
		for (const selected of this.selectedMaterials) {
			const original = this.buildplateMaterials.find(
				(bm) => bm.id === selected.m.id
			);
			const amount = selected.f.value || 1;

			if (selected.f.value === 0) {
				if (original) {
					await this.api.unassignMaterial(plate.id, selected.m.id);
				}
			} else if (!original) {
				await this.api.assignMaterial(plate.id, selected.m.id, amount);
			} else if (original.buildplateMaterial.amount !== selected.f.value) {
				await this.api.updateAssignment(plate.id, selected.m.id, amount);
			}
		}
		this.onSaved.emit(plate);
	}
	onCancel() {
		this.onClose.emit();
	}
	onReset() {}

	addMaterial() {
		const material = this.allMaterials.find(
			(m) => m.id === this.materialControl.value
		);
		if (!material) return;
		this.selectedMaterials.push({
			m: material,
			f: new FormControl<number | null>(1),
		});
		this.selectableMaterials = this.selectableMaterials.filter(
			(m) => m.id !== material.id
		);
		this.materialControl.setValue('');
	}

	removeMaterial(mid: string) {
		this.selectedMaterials = this.selectedMaterials.filter(
			(m) => m.m.id !== mid
		);
		this.selectableMaterials.push(
			this.allMaterials.find((m) => m.id === mid)!
		);
	}
}
