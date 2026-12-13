import { Component, EventEmitter, Input, OnInit, Output, ChangeDetectionStrategy } from '@angular/core';
import { FormGroup, FormControl, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { IMaterial } from '@ctypes/interfaces';
import { ApiService } from 'src/app/services/api/api.service';

@Component({
	selector: 'app-edit-material-popup',
	templateUrl: './edit-material-popup.component.html',
	styleUrls: ['./edit-material-popup.component.css'],
	changeDetection: ChangeDetectionStrategy.Eager,
	imports: [ReactiveFormsModule]
})
export class EditMaterialPopupComponent implements OnInit {
	@Output() onClose: EventEmitter<any> = new EventEmitter<any>();
	@Output() onSaved: EventEmitter<any> = new EventEmitter<any>();
	@Input() material!: IMaterial;

	constructor(private api: ApiService) {}

	materialForm: FormGroup = new FormGroup({
		vendor: new FormControl<string>('', {
			validators: [Validators.required],
		}),
		type: new FormControl<string>('', {
			validators: [Validators.required],
		}),
		color: new FormControl<string>('', {
			validators: [Validators.required],
		}),
		colorHex: new FormControl<string>('', {
			validators: [
				Validators.required,
				Validators.minLength(3),
				Validators.maxLength(6),
				Validators.pattern(/^[0-9a-fA-F]+$/),
			],
		}),
		costPerKilo: new FormControl<number>(20, {
			validators: [Validators.required, Validators.min(0.01)],
		}),
	});

	ngOnInit(): void {
		if (this.material) {
			this.materialForm.patchValue({
				vendor: this.material.vendor,
				type: this.material.type,
				color: this.material.colorName,
				colorHex: this.material.colorHex,
				costPerKilo: this.material.centsPerKilo / 100,
			});
		}
	}

	async onSubmit() {
		let mat = await this.api.updateMaterial({
			id: this.material.id!,
			vendor: this.materialForm.value.vendor!,
			type: this.materialForm.value.type!,
			colorName: this.materialForm.value.color!,
			colorHex: this.materialForm.value.colorHex!,
			centsPerKilo: this.priceInCentsPerKilo(),
		});
		this.onSaved.emit();
	}
	onCancel() {
		this.onClose.emit();
	}
	priceInCentsPerKilo() {
		return Math.ceil(this.materialForm.value.costPerKilo * 100);
	}
	onReset() {}
	async onDelete() {
		await this.api.deleteMaterial(this.material.id!);
		this.onSaved.emit();
	}
}
