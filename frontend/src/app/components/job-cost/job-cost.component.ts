import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import type { JobDetail } from '@printjob/shared';
import { CentsConverter } from '../../pipes/CentsConverter/centsConverter.pipe';

/** How the cost of a job comes together. */
@Component({
	selector: 'app-job-cost',
	templateUrl: './job-cost.component.html',
	styleUrls: ['./job-cost.component.css'],
	changeDetection: ChangeDetectionStrategy.Eager,
	imports: [CurrencyPipe, CentsConverter],
	host: { class: 'card' },
})
export class JobCostComponent {
	@Input() job!: JobDetail;
}
