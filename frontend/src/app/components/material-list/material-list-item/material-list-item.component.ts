import { Component, EventEmitter, Input, Output, ChangeDetectionStrategy } from '@angular/core';
import type { MaterialWithSpools } from '@printjob/shared';
import { MatIcon } from '@angular/material/icon';
import { CurrencyPipe } from '@angular/common';
import { UuidPipe } from '../../../pipes/uuid/uuid.pipe';
import { CentsConverter } from '../../../pipes/CentsConverter/centsConverter.pipe';

@Component({
	selector: '[material-list-item]',
	templateUrl: './material-list-item.component.html',
	styleUrls: ['./material-list-item.component.css'],
	changeDetection: ChangeDetectionStrategy.Eager,
	imports: [MatIcon, CurrencyPipe, UuidPipe, CentsConverter]
})
export class MaterialListItemComponent {
	@Input() material!: MaterialWithSpools;
	@Output() onEdit: EventEmitter<MaterialWithSpools> = new EventEmitter<MaterialWithSpools>();
	@Output() onDelete: EventEmitter<MaterialWithSpools> = new EventEmitter<MaterialWithSpools>();
	@Output() onSpool: EventEmitter<MaterialWithSpools> = new EventEmitter<MaterialWithSpools>();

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
