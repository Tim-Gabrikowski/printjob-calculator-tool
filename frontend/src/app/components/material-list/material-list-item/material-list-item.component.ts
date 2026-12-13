import { Component, EventEmitter, Input, Output, ChangeDetectionStrategy } from '@angular/core';
import { IMaterial } from '@ctypes/interfaces';

@Component({
	selector: '[material-list-item]',
	templateUrl: './material-list-item.component.html',
	styleUrls: ['./material-list-item.component.css'],
	changeDetection: ChangeDetectionStrategy.Eager,
	standalone: false
})
export class MaterialListItemComponent {
	@Input() material!: IMaterial;
	@Output() onEdit: EventEmitter<IMaterial> = new EventEmitter<IMaterial>();
	@Output() onDelete: EventEmitter<IMaterial> = new EventEmitter<IMaterial>();
	@Output() onSpool: EventEmitter<IMaterial> = new EventEmitter<IMaterial>();

	onEditButton(event: any) {
		event.stopPropagation();
		this.onEdit.emit(this.material);
	}
	onDeleteButton(event: any) {
		event.stopPropagation();
		this.onDelete.emit(this.material);
	}
	onSpoolButton(event: any) {
		event.stopPropagation();
		this.onSpool.emit(this.material);
	}
}
