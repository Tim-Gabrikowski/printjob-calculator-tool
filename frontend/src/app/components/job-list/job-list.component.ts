import { Component, OnInit } from '@angular/core';
import { IJob } from '@ctypes/interfaces';
import { ApiService } from 'src/app/services/api/api.service';

@Component({
	selector: 'app-job-list',
	templateUrl: './job-list.component.html',
	styleUrls: ['./job-list.component.css'],
})
export class JobListComponent implements OnInit {
	constructor(private api: ApiService) {}

	jobs: IJob[] = [];

	async ngOnInit(): Promise<void> {
		this.jobs = await this.api.getJobList();
	}
}
