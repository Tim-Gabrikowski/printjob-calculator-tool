import {
  Component,
  EventEmitter,
  Input,
  Output,
  HostListener,
  ChangeDetectionStrategy
} from '@angular/core';
import { IJob } from '@ctypes/interfaces';

@Component({
	selector: '[job-list-item]',
	templateUrl: './job-list-item.component.html',
	styleUrls: ['./job-list-item.component.css'],
	changeDetection: ChangeDetectionStrategy.Eager,
	standalone: false
})
export class JobListItemComponent {
	@Input() job!: IJob;
}
