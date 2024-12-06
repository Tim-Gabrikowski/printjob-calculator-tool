import {
	Component,
	EventEmitter,
	Input,
	Output,
	HostListener,
} from '@angular/core';
import { IJob } from '@ctypes/interfaces';

@Component({
	selector: '[job-list-item]',
	templateUrl: './job-list-item.component.html',
	styleUrls: ['./job-list-item.component.css'],
})
export class JobListItemComponent {
	@Input() job!: IJob;
}
