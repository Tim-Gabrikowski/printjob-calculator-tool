import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { IJob } from '@ctypes/interfaces';
import { ApiService } from 'src/app/services/api/api.service';

@Component({
	selector: 'app-job-list',
	templateUrl: './job-list.component.html',
	styleUrls: ['./job-list.component.css'],
})
export class JobListComponent implements OnInit {
	constructor(private api: ApiService, private router: Router) {}

	jobs: IJob[] = [];

	newJob: boolean = true;

	async ngOnInit(): Promise<void> {
		this.jobs = await this.api.getJobList();
	}

	onJobListEvent(job: IJob) {
		this.router.navigate(['job/' + job.id]);
	}
	onNewButton() {
		this.router.navigate(['new']);
	}
}
