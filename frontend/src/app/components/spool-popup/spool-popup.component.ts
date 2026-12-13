import { Component, EventEmitter, Input, OnInit, Output, ChangeDetectionStrategy } from '@angular/core';
import type { MaterialWithSpools, Spool } from '@printjob/shared';
import {
	SpoolItemComponent,
	type SpoolDraft,
} from './spool-item/spool-item.component';

@Component({
	selector: 'app-spool-popup',
	templateUrl: './spool-popup.component.html',
	styleUrls: ['./spool-popup.component.css'],
	changeDetection: ChangeDetectionStrategy.Eager,
	imports: [SpoolItemComponent]
})
export class SpoolPopupComponent implements OnInit {
	@Output() onClose: EventEmitter<any> = new EventEmitter<any>();
	@Output() onSaved: EventEmitter<any> = new EventEmitter<any>();
	@Input() material!: MaterialWithSpools;

	emptySpool: SpoolDraft = {
		materialId: '',
		emptyWeight: 0,
		fullWeight: 0,
		currentWeight: 0,
	};
	ngOnInit(): void {
		this.emptySpool.materialId = this.material.id;
	}

	onCancel() {
		this.onClose.emit();
	}
	onDeleteSpool(id: number) {
		this.material.spools = this.material.spools.filter(
			(spool) => spool.id !== id
		);
	}
	onUpdateSpool(spool: Spool) {
		const index = this.material.spools.findIndex((s) => s.id === spool.id);
		if (index !== -1) {
			this.material.spools[index] = spool;
		}
	}
	onNewSpool(spool: Spool) {
		this.material.spools.push(spool);
	}
}
