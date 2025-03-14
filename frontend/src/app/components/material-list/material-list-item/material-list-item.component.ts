import { Component, Input } from '@angular/core';
import { IMaterial } from '@ctypes/interfaces';

@Component({
	selector: '[material-list-item]',
	templateUrl: './material-list-item.component.html',
	styleUrls: ['./material-list-item.component.css'],
})
export class MaterialListItemComponent {
	@Input() material!: IMaterial;
}
