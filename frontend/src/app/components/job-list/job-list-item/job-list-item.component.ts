import {
  Component,
  EventEmitter,
  Input,
  Output,
  HostListener,
  ChangeDetectionStrategy
} from '@angular/core';
import type { JobWithPlates } from '@printjob/shared';
import { CurrencyPipe } from '@angular/common';
import { UuidPipe } from '../../../pipes/uuid/uuid.pipe';
import { CentsConverter } from '../../../pipes/CentsConverter/centsConverter.pipe';

@Component({
	selector: '[job-list-item]',
	templateUrl: './job-list-item.component.html',
	styleUrls: ['./job-list-item.component.css'],
	changeDetection: ChangeDetectionStrategy.Eager,
	imports: [CurrencyPipe, UuidPipe, CentsConverter]
})
export class JobListItemComponent {
	@Input() job!: JobWithPlates;
}
