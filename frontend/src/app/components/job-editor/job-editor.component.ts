import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
	selector: 'app-job-editor',
	templateUrl: './job-editor.component.html',
	styleUrls: ['./job-editor.component.css'],
})
export class JobEditorComponent implements OnInit {
	constructor(private route: ActivatedRoute) {}
	ngOnInit(): void {}
}
