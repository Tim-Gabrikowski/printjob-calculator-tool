import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import type {
	Buildplate,
	BuildplateWithMaterials,
	JobDetail,
	JobDetailPlate,
	PlateMaterial,
} from '@printjob/shared';
import { ApiService } from 'src/app/services/api/api.service';
import { MatIcon } from '@angular/material/icon';
import { EditJobPopupComponent } from '../edit-job-popup/edit-job-popup.component';
import { BuildplateEditorComponent } from '../buildplate-editor/buildplate-editor.component';
import { CurrencyPipe } from '@angular/common';
import { CentsConverter } from '../../pipes/CentsConverter/centsConverter.pipe';

@Component({
	selector: 'app-job-detail',
	templateUrl: './job-detail.component.html',
	styleUrls: ['./job-detail.component.css'],
	changeDetection: ChangeDetectionStrategy.Eager,
	imports: [MatIcon, EditJobPopupComponent, BuildplateEditorComponent, CurrencyPipe, CentsConverter]
})
export class JobDetailComponent implements OnInit {
	constructor(
		private route: ActivatedRoute,
		private api: ApiService,
		private router: Router
	) {}

	job?: JobDetail;

	editJob: boolean = false;
	plateEdit: BuildplateWithMaterials | null = null;
	plateEditor: boolean = false;

	async ngOnInit() {
		let id = this.route.snapshot.paramMap.get('uuid') || '';
		let j = await this.api.getJob(id).catch((e) => console.log(e));
		if (j) {
			this.job = j;
			// this.editPlate(this.job!.buildplates![0]);
		} else {
			this.router.navigate(['not-found']);
		}
	}

	getPrintCount(): number {
		let sum = 0;

		for (const plate of this.job?.buildplates ?? []) {
			sum += plate.count;
		}
		return sum;
	}
	calculateTotalMass(materials: PlateMaterial[] = []): number {
		let result = 0;
		for (const m of materials) {
			result += m.buildplateMaterial.amount;
		}
		return result;
	}

	onEditButton() {
		this.editJob = true;
	}
	onCloseEditor() {
		this.editJob = false;
	}
	onSavedEditor(updated: JobDetail) {
		this.job = updated;
		this.editJob = false;
	}
	editPlate(plate: JobDetailPlate | undefined) {
		this.plateEdit = plate ? plate : null;
		this.plateEditor = true;
	}
	async deletePlate(plate: JobDetailPlate) {
		await this.api.deletePlate(plate.id);
		this.job = await this.api.getJob(this.job!.id);
	}
	closePlateEditor() {
		this.plateEdit = null;
		this.plateEditor = false;
	}
	async onPlateEditorSave(_plate: Buildplate) {
		this.plateEditor = false;
		this.plateEdit = null;
		this.job = await this.api.getJob(this.job!.id);
	}
	addPlate() {
		this.editPlate(undefined);
	}
}
