import { Component, EventEmitter, Output, Input, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { FormGroup, FormControl, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { JobStates } from '@ctypes/enums';
import { IJob } from '@ctypes/interfaces';
import { ApiService } from 'src/app/services/api/api.service';

@Component({
	selector: 'app-edit-job-popup',
	templateUrl: './edit-job-popup.component.html',
	styleUrls: ['./edit-job-popup.component.css'],
	changeDetection: ChangeDetectionStrategy.Eager,
	imports: [ReactiveFormsModule]
})
export class EditJobPopupComponent implements OnInit {
	@Output() onClose: EventEmitter<any> = new EventEmitter<any>();
	@Output() onSaved: EventEmitter<IJob> = new EventEmitter<IJob>();
	@Input() job?: IJob;

	stateOptions: string[] = Object.values(JobStates);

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
		if (!this.jobForm.valid) return;

		this.job!.name = this.jobForm.value.name;
		this.job!.recipient = this.jobForm.value.recipient;
		this.job!.status = this.jobForm.value.status;

		this.job = await this.api.updateJob(this.job!);
		this.onSaved.emit(this.job);
	}
	onCancel() {
		this.onClose.emit();
	}
	onReset() {}
}
