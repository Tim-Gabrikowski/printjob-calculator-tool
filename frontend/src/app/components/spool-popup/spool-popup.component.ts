import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Router } from '@angular/router';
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

	constructor(private api: ApiService) {}
}
