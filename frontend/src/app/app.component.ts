import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { ThemeService } from './services/theme/theme.service';
import { HeaderBarComponent } from './components/header-bar/header-bar.component';
import { RouterOutlet } from '@angular/router';

@Component({
	selector: 'app-root',
	templateUrl: './app.component.html',
	styleUrls: ['./app.component.css'],
	changeDetection: ChangeDetectionStrategy.Eager,
	imports: [HeaderBarComponent, RouterOutlet]
})
export class AppComponent implements OnInit {
	constructor(private theme: ThemeService) {}

	title: string = 'Printjob-Calculator';

	ngOnInit(): void {
		this.theme.setToUserPref();
	}
}
