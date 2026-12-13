import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { IBuildplate, IJob, IMaterial } from '@ctypes/interfaces';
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

	job?: IJob;

	editJob: boolean = false;
	plateEdit: IBuildplate | null = null;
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

		for (let i = 0; i < this.job!.buildplates!.length; i++) {
			const element = this.job!.buildplates![i];
			sum += element!.count;
		}
		return sum;
	}
	calculateTotalMass(materials: IMaterial[] = []): number {
		let result = 0;
		for (let i = 0; i < materials.length; i++) {
			const m = materials[i];
			if (m.buildplateMaterial) {
				result += m.buildplateMaterial.amount;
			}
		}
		return result;
	}

	onEditButton() {
		this.editJob = true;
	}
	onCloseEditor() {
		this.editJob = false;
	}
	onSavedEditor(nj: IJob) {
		this.job!.name = nj.name;
		this.job!.recipient = nj.recipient;
		this.job!.status = nj.status;
		this.editJob = false;
	}
	editPlate(plate: IBuildplate | undefined) {
		this.plateEdit = plate ? plate : null;
		this.plateEditor = true;
	}
	async deletePlate(plate: IBuildplate) {
		await this.api.deletePlate(plate);
		this.job = await this.api.getJob(this.job!.id!);
	}
	closePlateEditor() {
		this.plateEdit = null;
		this.plateEditor = false;
	}
	async onPlateEditorSave(pl: IBuildplate) {
		this.plateEditor = false;
		this.plateEdit = null;
		this.job! = await this.api.getJob(this.job!.id!);
	}
	addPlate() {
		this.editPlate(undefined);
	}
}
