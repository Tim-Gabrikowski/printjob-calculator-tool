import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { IBuildplate, IMaterial } from '@ctypes/interfaces';
import { ApiService } from 'src/app/services/api/api.service';

@Component({
	selector: 'app-buildplate-editor',
	templateUrl: './buildplate-editor.component.html',
	styleUrls: ['./buildplate-editor.component.css'],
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
	selectedMaterials: IMaterial[] = [];
	buildplateMaterials: IMaterial[] = [];

	materialControl = new FormControl<string>('', [Validators.required]);
	amountControl = new FormControl<number>(1, {
		validators: [Validators.required, Validators.min(1)],
	});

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
		printed: new FormControl<number>(1, {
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
				this.plate.materials?.map((m) => ({ ...m })) || [];
			this.buildplateMaterials =
				this.plate.materials?.map((m) => ({ ...m })) || [];
		}
		this.selectableMaterials = this.allMaterials.filter(
			(m) => !this.selectedMaterials.find((sm) => sm.id === m.id)
		);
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

		// TODO: Color/Materials
		let newMaterials = this.selectedMaterials.filter(
			(sm) => !this.buildplateMaterials.find((bm) => bm.id === sm.id)
		);
		for (const material of newMaterials) {
			if (!material.buildplateMaterial) continue;
			await this.api.assignMaterial(
				this.plate!.id!,
				material.id!,
				material.buildplateMaterial.amount
			);
		}
		let removedMaterials = this.buildplateMaterials.filter(
			(bm) => !this.selectedMaterials.find((sm) => sm.id === bm.id)
		);
		for (const material of removedMaterials) {
			if (!material.buildplateMaterial) continue;
			await this.api.unassignMaterial(this.plate!.id!, material.id!);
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
			amount: this.amountControl.value || 1,
		};
		this.selectedMaterials.push(material);
		this.selectableMaterials = this.selectableMaterials.filter(
			(m) => m.id !== material.id
		);
		this.materialControl.setValue('');
		this.amountControl.setValue(1);
	}
	removeMaterial(mid: string) {
		this.selectedMaterials = this.selectedMaterials.filter(
			(m) => m.id !== mid
		);
		this.selectableMaterials.push(
			this.allMaterials.find((m) => m.id === mid)!
		);
	}
}
