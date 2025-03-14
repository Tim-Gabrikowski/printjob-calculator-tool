import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { IJob, IMaterial } from '@ctypes/interfaces';
import { ApiService } from 'src/app/services/api/api.service';

@Component({
	selector: 'app-material-list',
	templateUrl: './material-list.component.html',
	styleUrls: ['./material-list.component.css'],
})
export class MaterialListComponent {
	constructor(private api: ApiService, private router: Router) {}

	materials: IMaterial[] = [];

	newMaterial: boolean = false;

	async ngOnInit(): Promise<void> {
		this.materials = await this.api.getMaterials();
	}

	onListEvent(mat: IMaterial) {
		this.router.navigate(['material/' + mat.id]);
	}
	onNewButton() {
		this.newMaterial = true;
	}
	onCloseEditor() {
		this.newMaterial = false;
	}
}
