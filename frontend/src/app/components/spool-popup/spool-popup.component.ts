import { Component, EventEmitter, Input, Output } from '@angular/core';
import { IMaterial } from '@ctypes/interfaces';
import { ApiService } from 'src/app/services/api/api.service';

@Component({
	selector: 'app-spool-popup',
	templateUrl: './spool-popup.component.html',
	styleUrls: ['./spool-popup.component.css'],
})
export class SpoolPopupComponent {
	@Output() onClose: EventEmitter<any> = new EventEmitter<any>();
	@Output() onSaved: EventEmitter<any> = new EventEmitter<any>();
	@Input() material!: IMaterial;

	onCancel() {
		this.onClose.emit();
	}
	onDeleteSpool(id: number) {
		this.material.spools = this.material!.spools!.filter(
			(spool) => spool.id !== id
		);
	}
	onUpdateSpool(spool: any) {
		const index = this.material.spools!.findIndex((s) => s.id === spool.id);
		if (index !== -1) {
			this.material.spools![index] = spool;
		}
	}
}
