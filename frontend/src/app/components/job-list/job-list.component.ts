import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { Router } from '@angular/router';
import { MatIcon } from '@angular/material/icon';
import {
	JobStateSchema,
	type JobStates,
	type JobWithPlates,
} from '@printjob/shared';
import { ApiService } from 'src/app/services/api/api.service';
import { CentsConverter } from '../../pipes/CentsConverter/centsConverter.pipe';
import { jobStatusLabel } from '../job-status';
import { NewJobPopupComponent } from '../new-job-popup/new-job-popup.component';
import { groupJobs, type JobFilter, type JobGroup } from './job-groups';
import { JobListItemComponent } from './job-list-item/job-list-item.component';

@Component({
	selector: 'app-job-list',
	templateUrl: './job-list.component.html',
	changeDetection: ChangeDetectionStrategy.Eager,
	imports: [
		CurrencyPipe,
		CentsConverter,
		MatIcon,
		JobListItemComponent,
		NewJobPopupComponent,
	],
})
export class JobListComponent implements OnInit {
	constructor(private api: ApiService, private router: Router) {}

	readonly states: readonly JobStates[] = JobStateSchema.options;
	readonly statusLabel = jobStatusLabel;

	jobs: JobWithPlates[] = [];
	loaded = false;

	filter: JobFilter = {
		search: '',
		status: '',
		hidePaid: true,
		sort: 'newest',
	};
	groups: JobGroup[] = [];
	/** States whose group is collapsed. */
	collapsed = new Set<JobStates>();

	newJob: boolean = false;

	async ngOnInit(): Promise<void> {
		this.jobs = await this.api.getJobList();
		this.loaded = true;
		this.update();
	}

	setFilter(change: Partial<JobFilter>) {
		this.filter = { ...this.filter, ...change };
		this.update();
	}

	// the dropdowns deliver plain strings
	onStatus(value: string) {
		this.setFilter({ status: this.states.find((s) => s === value) ?? '' });
	}
	onSort(value: string) {
		const sort = value === 'name' || value === 'price' ? value : 'newest';
		this.setFilter({ sort });
	}

	private update() {
		this.groups = groupJobs(this.jobs, this.filter);
	}

	toggle(status: JobStates) {
		if (!this.collapsed.delete(status)) this.collapsed.add(status);
	}

	onJobListEvent(job: JobWithPlates) {
		this.router.navigate(['job/' + job.id]);
	}
	onNewButton() {
		this.newJob = true;
	}
	onCloseEditor() {
		this.newJob = false;
	}
}
