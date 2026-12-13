import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { Router } from '@angular/router';
import { IJob } from '@ctypes/interfaces';
import { ApiService } from 'src/app/services/api/api.service';

@Component({
	selector: 'app-job-list',
	templateUrl: './job-list.component.html',
	styleUrls: ['./job-list.component.css'],
	changeDetection: ChangeDetectionStrategy.Eager,
	standalone: false
})
export class JobListComponent implements OnInit {
	constructor(private api: ApiService, private router: Router) {}

	jobs: IJob[] = [];

	newJob: boolean = false;

	async ngOnInit(): Promise<void> {
		this.jobs = await this.api.getJobList();
	}

	onJobListEvent(job: IJob) {
		this.router.navigate(['job/' + job.id]);
	}
	onNewButton() {
		this.newJob = true;
	}
	onCloseEditor() {
		this.newJob = false;
	}
}
