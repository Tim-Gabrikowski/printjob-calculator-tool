import { Component, EventEmitter, Output, ChangeDetectionStrategy } from '@angular/core';
import { FormGroup, FormControl, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { ApiService } from 'src/app/services/api/api.service';

@Component({
	selector: 'app-new-material-popup',
	templateUrl: './new-material-popup.component.html',
	styleUrls: ['./new-material-popup.component.css'],
	changeDetection: ChangeDetectionStrategy.Eager,
	imports: [ReactiveFormsModule]
})
export class NewMaterialPopupComponent {
	@Output() onClose: EventEmitter<any> = new EventEmitter<any>();
	@Output() onSaved: EventEmitter<any> = new EventEmitter<any>();

	constructor(private router: Router, private api: ApiService) {}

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
		costPerKilo: new FormControl<number>(10.0, {
			validators: [Validators.required, Validators.min(0.01)],
		}),
	});

	async onSubmit() {
		let mat = await this.api.createMaterial({
			vendor: this.materialForm.value.vendor!,
			type: this.materialForm.value.type!,
			colorName: this.materialForm.value.color!,
			colorHex: this.materialForm.value.colorHex!,
			centsPerKilo: this.priceInCentsPerKilo(),
		});
		this.onSaved.emit(mat);
	}
	onCancel() {
		this.onClose.emit();
	}
	priceInCentsPerKilo() {
		return Math.ceil(this.materialForm.value.costPerKilo * 100);
	}
	onReset() {}
}
