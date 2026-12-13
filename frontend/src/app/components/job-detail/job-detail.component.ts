import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import type {
	Buildplate,
	BuildplateWithColors,
	JobDetail,
	JobDetailPlate,
	PlateColor,
} from '@printjob/shared';
import { ApiService } from 'src/app/services/api/api.service';
import { MatIcon } from '@angular/material/icon';
import { EditJobPopupComponent } from '../edit-job-popup/edit-job-popup.component';
import { BuildplateEditorComponent } from '../buildplate-editor/buildplate-editor.component';
import { CurrencyPipe, DatePipe } from '@angular/common';
import { CentsConverter } from '../../pipes/CentsConverter/centsConverter.pipe';
import { UuidPipe } from '../../pipes/uuid/uuid.pipe';
import { jobStatusLabel } from '../job-status';
import { JobCostComponent } from '../job-cost/job-cost.component';

@Component({
	selector: 'app-job-detail',
	templateUrl: './job-detail.component.html',
	styleUrls: ['./job-detail.component.css'],
	changeDetection: ChangeDetectionStrategy.Eager,
	imports: [
		MatIcon,
		RouterLink,
		EditJobPopupComponent,
		BuildplateEditorComponent,
		JobCostComponent,
		CurrencyPipe,
		DatePipe,
		UuidPipe,
		CentsConverter,
	],
})
export class JobDetailComponent implements OnInit {
	constructor(
		private route: ActivatedRoute,
		private api: ApiService,
		private router: Router
	) {}

	job?: JobDetail;

	readonly statusLabel = jobStatusLabel;

	editJob: boolean = false;
	plateEdit: BuildplateWithColors | null = null;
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

	printedPercent(plate: JobDetailPlate): number {
		if (plate.count <= 0) return 0;
		return Math.min(100, Math.round((plate.printed / plate.count) * 100));
	}
	calculateTotalMass(colors: PlateColor[] = []): number {
		let result = 0;
		for (const color of colors) {
			result += color.buildplateColor.amount;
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
