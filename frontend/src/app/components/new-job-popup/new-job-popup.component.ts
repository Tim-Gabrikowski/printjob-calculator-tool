import { Component, EventEmitter, Output, ChangeDetectionStrategy } from '@angular/core';
import { FormGroup, FormControl, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { MatIcon } from '@angular/material/icon';
import { ApiService } from 'src/app/services/api/api.service';

@Component({
	selector: 'app-new-job-popup',
	templateUrl: './new-job-popup.component.html',
	changeDetection: ChangeDetectionStrategy.Eager,
	imports: [ReactiveFormsModule, MatIcon]
})
export class NewJobPopupComponent {
	@Output() onClose: EventEmitter<any> = new EventEmitter<any>();

	constructor(private router: Router, private api: ApiService) {}

	jobForm: FormGroup = new FormGroup({
		name: new FormControl<string>('', {
			validators: [Validators.required],
		}),
		recipient: new FormControl<string>('', {
			validators: [Validators.required],
		}),
	});

	async onSubmit() {
		let job = await this.api.createJob({
			name: this.jobForm.value.name,
			recipient: this.jobForm.value.recipient,
		});
		this.router.navigate(['job/' + job.id]);
	}
	onCancel() {
		this.onClose.emit();
	}
	onReset() {}
}
