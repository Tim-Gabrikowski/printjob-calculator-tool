import { Component } from '@angular/core';
import { FormGroup, FormControl, Validators } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
	selector: 'app-new-job-popup',
	templateUrl: './new-job-popup.component.html',
	styleUrls: ['./new-job-popup.component.css'],
})
export class NewJobPopupComponent {
	constructor(private router: Router) {}
	jobForm: FormGroup = new FormGroup({
		name: new FormControl<string>('', {
			validators: [Validators.required],
		}),
		recipient: new FormControl<string>('', {
			validators: [Validators.required],
		}),
	});

	onSubmit() {
		this.router.navigate(['new'], { queryParams: this.jobForm.value });
	}
	onReset() {}
}
