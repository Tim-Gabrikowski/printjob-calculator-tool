import { Component, EventEmitter, Input, OnInit, Output, ChangeDetectionStrategy } from '@angular/core';
import { FormControl, Validators, ReactiveFormsModule } from '@angular/forms';
import type { Spool } from '@printjob/shared';
import { ApiService } from 'src/app/services/api/api.service';
import { MatIcon } from '@angular/material/icon';

/** A spool that has not been saved yet. */
export interface SpoolDraft {
	id?: undefined;
	materialId: string;
	fullWeight: number;
	emptyWeight: number;
	currentWeight: number;
}

@Component({
	selector: 'spool-item',
	templateUrl: './spool-item.component.html',
	styleUrls: ['./spool-item.component.css'],
	changeDetection: ChangeDetectionStrategy.Eager,
	imports: [ReactiveFormsModule, MatIcon]
})
export class SpoolItemComponent implements OnInit {
	@Input() spool!: Spool | SpoolDraft;
	@Input() isNewSpool: boolean = false;
	@Output() deleteSpool: EventEmitter<number> = new EventEmitter<number>();
	@Output() saveSpool: EventEmitter<Spool> = new EventEmitter<Spool>();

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
		// text inputs deliver strings once edited; the API expects integers
		const weights = {
			emptyWeight: Number(this.emptyWeightControl.value),
			fullWeight: Number(this.fullWeightControl.value),
			currentWeight: Number(this.currentWeightControl.value),
		};
		Object.assign(this.spool, weights);

		this.percentage = this.calculatePercentage();

		const id = this.spool.id;
		const saved =
			this.isNewSpool || id === undefined
				? await this.apiService.createSpool({
						materialId: this.spool.materialId!,
						...weights,
				  })
				: await this.apiService.updateSpool(id, weights);
		this.spool = saved;

		this.saveSpool.emit(saved);
	}
	isValid(): boolean {
		return (
			this.emptyWeightControl.valid &&
			this.fullWeightControl.valid &&
			this.currentWeightControl.valid
		);
	}
	async onDelete(): Promise<void> {
		const id = this.spool.id;
		if (id === undefined) return;
		await this.apiService.deleteSpool(id);
		this.deleteSpool.emit(id);
	}
}
