import { Component, Input } from '@angular/core';
import { ISpool } from '@ctypes/interfaces';

@Component({
	selector: 'spool-item',
	templateUrl: './spool-item.component.html',
	styleUrls: ['./spool-item.component.css'],
})
export class SpoolItemComponent {
	@Input() spool!: ISpool;
}
