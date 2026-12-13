import { Component, EventEmitter, Output, Input, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { FormGroup, FormControl, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { MatIcon } from '@angular/material/icon';
import {
	JobStateSchema,
	JobStates,
	type Job,
	type JobDetail,
} from '@printjob/shared';
import { ApiService } from 'src/app/services/api/api.service';
import { jobStatusLabel } from '../job-status';

@Component({
	selector: 'app-edit-job-popup',
	templateUrl: './edit-job-popup.component.html',
	changeDetection: ChangeDetectionStrategy.Eager,
	imports: [ReactiveFormsModule, MatIcon]
})
export class EditJobPopupComponent implements OnInit {
	@Output() onClose: EventEmitter<any> = new EventEmitter<any>();
	@Output() onSaved: EventEmitter<JobDetail> = new EventEmitter<JobDetail>();
	@Input() job?: Job;

	stateOptions: readonly JobStates[] = JobStateSchema.options;
	readonly statusLabel = jobStatusLabel;

	constructor(private api: ApiService) {}

	jobForm: FormGroup = new FormGroup({
		name: new FormControl<string>('', {
			validators: [Validators.required, Validators.minLength(1)],
		}),
		recipient: new FormControl<string>('', {
			validators: [Validators.required, Validators.minLength(1)],
		}),
		status: new FormControl<JobStates>(JobStates.QUEUED, {
			validators: [Validators.required],
		}),
	});

	ngOnInit() {
		this.jobForm.setValue({
			name: this.job?.name,
			recipient: this.job?.recipient,
			status: <JobStates>this.job?.status,
		});
	}

	async onSubmit() {
		if (!this.jobForm.valid || !this.job) return;

		const { name, recipient, status } = this.jobForm.value;
		const updated = await this.api.updateJob(this.job.id, {
			name,
			recipient,
			status,
		});
		this.onSaved.emit(updated);
	}
	onCancel() {
		this.onClose.emit();
	}
	onReset() {}
}
