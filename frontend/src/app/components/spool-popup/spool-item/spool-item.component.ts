import { Component, EventEmitter, Input, OnInit, Output, ChangeDetectionStrategy } from '@angular/core';
import { FormControl, Validators, ReactiveFormsModule } from '@angular/forms';
import { ISpool } from '@ctypes/interfaces';
import { ApiService } from 'src/app/services/api/api.service';
import { MatIcon } from '@angular/material/icon';

@Component({
	selector: 'spool-item',
	templateUrl: './spool-item.component.html',
	styleUrls: ['./spool-item.component.css'],
	changeDetection: ChangeDetectionStrategy.Eager,
	imports: [ReactiveFormsModule, MatIcon]
})
export class SpoolItemComponent implements OnInit {
	@Input() spool!: ISpool;
	@Input() isNewSpool: boolean = false;
	@Output() deleteSpool: EventEmitter<any> = new EventEmitter<any>();
	@Output() saveSpool: EventEmitter<ISpool> = new EventEmitter<ISpool>();

	constructor(private apiService: ApiService) {} // Replace 'any' with the actual type of your API service

	percentage: number = 0;

	emptyWeightControl: FormControl<number> = new FormControl<number>(0, {
		nonNullable: true,
		validators: [
			Validators.required,
			Validators.pattern('^[0-9]*$'),
			Validators.min(0),
		],
	});
	fullWeightControl: FormControl<number> = new FormControl<number>(0, {
		nonNullable: true,
		validators: [
			Validators.required,
			Validators.pattern('^[0-9]*$'),
			Validators.min(1),
		],
	});
	currentWeightControl: FormControl<number> = new FormControl<number>(0, {
		nonNullable: true,
		validators: [
			Validators.required,
			Validators.pattern('^[0-9]*$'),
			Validators.min(1),
		],
	});

	ngOnInit(): void {
		this.percentage = this.calculatePercentage();
		this.emptyWeightControl.setValue(this.spool.emptyWeight);
		this.fullWeightControl.setValue(this.spool.fullWeight);
		this.currentWeightControl.setValue(this.spool.currentWeight);
	}
	calculatePercentage(): number {
		if (this.spool.fullWeight == 0) {
			return 0;
		}
		return Math.round(
			((this.spool.currentWeight - this.spool.emptyWeight) /
				(this.spool.fullWeight - this.spool.emptyWeight)) *
				100
		);
	}
	async onSave(): Promise<void> {
		if (!this.isValid()) return;
		this.spool.emptyWeight = this.emptyWeightControl.value;
		this.spool.fullWeight = this.fullWeightControl.value;
		this.spool.currentWeight = this.currentWeightControl.value;

		this.percentage = this.calculatePercentage();

		if (this.isNewSpool) {
			this.spool = await this.apiService.createSpool(
				this.spool.materialId,
				this.spool.fullWeight,
				this.spool.emptyWeight,
				this.spool.currentWeight
			);
		} else {
			this.spool = await this.apiService.updateSpool(this.spool);
		}

		this.saveSpool.emit(this.spool);
	}
	isValid(): boolean {
		return (
			this.emptyWeightControl.valid &&
			this.fullWeightControl.valid &&
			this.currentWeightControl.valid
		);
	}
	async onDelete(): Promise<void> {
		await this.apiService.deleteSpool(this.spool.id!);
		this.deleteSpool.emit(this.spool.id);
	}
}
