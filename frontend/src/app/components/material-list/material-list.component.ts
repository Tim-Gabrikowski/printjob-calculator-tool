import { Component, ChangeDetectionStrategy } from '@angular/core';
import { Router } from '@angular/router';
import { IJob, IMaterial } from '@ctypes/interfaces';
import { ApiService } from 'src/app/services/api/api.service';
import { MaterialListItemComponent } from './material-list-item/material-list-item.component';
import { NewMaterialPopupComponent } from '../new-material-popup/new-material-popup.component';
import { EditMaterialPopupComponent } from '../edit-material-popup/edit-material-popup.component';
import { SpoolPopupComponent } from '../spool-popup/spool-popup.component';

@Component({
	selector: 'app-material-list',
	templateUrl: './material-list.component.html',
	styleUrls: ['./material-list.component.css'],
	changeDetection: ChangeDetectionStrategy.Eager,
	imports: [MaterialListItemComponent, NewMaterialPopupComponent, EditMaterialPopupComponent, SpoolPopupComponent]
})
export class MaterialListComponent {
	constructor(
		private api: ApiService,
		private router: Router,
	) {}

	materials: IMaterial[] = [];

	newMaterial: boolean = false;
	editMaterial: IMaterial | null = null;
	spoolMaterial: IMaterial | null = null;

	async ngOnInit(): Promise<void> {
		await this.loadMaterials();
	}

	onListEvent(mat: IMaterial) {
		this.router.navigate(['material/' + mat.id]);
	}
	async loadMaterials() {
		this.materials = await this.api.getMaterials();
	}
	onNewButton() {
		this.newMaterial = true;
	}
	onEditMaterial(mat: IMaterial) {
		this.editMaterial = mat;
	}
	onSpoolMaterial(mat: IMaterial) {
		this.spoolMaterial = mat;
	}
	async onDeleteMaterial(mat: IMaterial) {
		await this.api.deleteMaterial(mat.id!);
		this.materials = this.materials.filter((m) => m.id !== mat.id);
	}
	onCloseEditPopup() {
		this.editMaterial = null;
	}
	onCloseNewPopup() {
		this.newMaterial = false;
	}
	onCloseSpoolPopup() {
		this.spoolMaterial = null;
	}
	async onSaved() {
		this.editMaterial = null;
		this.newMaterial = false;
		this.spoolMaterial = null;
		await this.loadMaterials();
	}
}
