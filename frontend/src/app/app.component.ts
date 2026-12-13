import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { ThemeService } from './services/theme/theme.service';

@Component({
	selector: 'app-root',
	templateUrl: './app.component.html',
	styleUrls: ['./app.component.css'],
	changeDetection: ChangeDetectionStrategy.Eager,
	standalone: false
})
export class AppComponent implements OnInit {
	constructor(private theme: ThemeService) {}

	title: string = 'Printjob-Calculator';

	ngOnInit(): void {
		this.theme.setToUserPref();
	}
}
