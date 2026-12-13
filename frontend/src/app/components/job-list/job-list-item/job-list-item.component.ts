import { Component, Input, ChangeDetectionStrategy } from '@angular/core';
import { CurrencyPipe, DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import type { JobWithPlates } from '@printjob/shared';
import { UuidPipe } from '../../../pipes/uuid/uuid.pipe';
import { CentsConverter } from '../../../pipes/CentsConverter/centsConverter.pipe';
import { jobStatusLabel } from '../../job-status';
import { printProgress } from '../job-groups';

/** One row of the job list. */
@Component({
	selector: '[job-list-item]',
	templateUrl: './job-list-item.component.html',
	styleUrls: ['./job-list-item.component.css'],
	changeDetection: ChangeDetectionStrategy.Eager,
	imports: [CurrencyPipe, DatePipe, RouterLink, UuidPipe, CentsConverter],
	host: { class: 'item' },
})
export class JobListItemComponent {
	@Input() job!: JobWithPlates;

	readonly statusLabel = jobStatusLabel;

	get progress() {
		return printProgress(this.job);
	}
}
