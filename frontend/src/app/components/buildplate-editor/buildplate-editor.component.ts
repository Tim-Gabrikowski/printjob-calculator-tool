import { Component, EventEmitter, Input, OnInit, Output, ChangeDetectionStrategy } from '@angular/core';
import { FormControl, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { IBuildplate, IMaterial } from '@ctypes/interfaces';
import { ApiService } from 'src/app/services/api/api.service';
import { MatIcon } from '@angular/material/icon';

@Component({
	selector: 'app-buildplate-editor',
	templateUrl: './buildplate-editor.component.html',
	styleUrls: ['./buildplate-editor.component.css'],
	changeDetection: ChangeDetectionStrategy.Eager,
	imports: [ReactiveFormsModule, MatIcon]
})
export class BuildplateEditorComponent implements OnInit {
	@Output() onClose: EventEmitter<any> = new EventEmitter<any>();
	@Output() onSaved: EventEmitter<IBuildplate> =
		new EventEmitter<IBuildplate>();

	@Input() plate: IBuildplate | null = null;
	@Input() jobId: string = '';

	newPlate: boolean = true;

	allMaterials: IMaterial[] = [];
	selectableMaterials: IMaterial[] = [];
	selectedMaterials: { m: IMaterial; f: FormControl<number | null> }[] = [];
	buildplateMaterials: IMaterial[] = [];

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
				name: this.plate?.name,
				description: this.plate?.description,
				count: this.plate?.count,
				printed: this.plate?.printed,
				printTime: this.plate?.printTime,
			});
			//copy the lists to avoid modifying the original
			this.selectedMaterials =
				this.plate.materials?.map((m) => ({
					m: m,
					f: new FormControl<number | null>(
						m.buildplateMaterial?.amount || 1,
						[Validators.required, Validators.min(1)]
					),
				})) || [];
			this.buildplateMaterials =
				this.plate.materials?.map((m) => ({ ...m })) || [];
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
		let newPlate = this.plate === null;

		this.plate = {
			...this.plate,
			...this.plateForm.value,
		};
		if (newPlate) {
			this.plate = await this.api.createPlate(this.jobId, this.plate!);
		} else {
			this.plate = await this.api.updatePlate(this.plate!);
		}

		// find all materials that are not in the buildplate yet
		let newMaterials = this.selectedMaterials.filter(
			(sm) => !this.buildplateMaterials.find((bm) => bm.id === sm.m.id)
		);
		for (const material of newMaterials) {
			if (!material.m.buildplateMaterial) continue;
			await this.api.assignMaterial(
				this.plate!.id!,
				material.m.id!,
				material.f.value || 1
			);
		}

		// find all materials that are not selected anymore => amount = 0
		let removedMaterials = this.selectedMaterials.filter(
			(sm) => sm.f.value == 0
		);
		for (const material of removedMaterials) {
			if (!material.m.buildplateMaterial) continue;
			await this.api.unassignMaterial(this.plate!.id!, material.m.id!);
		}

		// find all plates that have a different amount
		let updatedMaterials = this.selectedMaterials.filter((sm) =>
			this.buildplateMaterials.find(
				(bm) =>
					bm.id === sm.m.id &&
					bm.buildplateMaterial?.amount !== sm.f.value
			)
		);
		for (const material of updatedMaterials) {
			if (!material.m.buildplateMaterial) continue;
			await this.api.updateAssignment(
				this.plate!.id!,
				material.m.id!,
				material.f.value || 1
			);
		}
		this.onSaved.emit(this.plate);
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
		material.buildplateMaterial = {
			buildplateId: this.plate?.id || '',
			materialId: material.id || '',
			amount: 1,
		};
		this.selectedMaterials.push({
			m: material,
			f: new FormControl<number | null>(
				material.buildplateMaterial.amount
			),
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
