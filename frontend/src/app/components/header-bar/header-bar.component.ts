import { Component, Input, ChangeDetectionStrategy } from '@angular/core';
import { ThemeService } from 'src/app/services/theme/theme.service';

@Component({
	selector: 'app-header-bar',
	templateUrl: './header-bar.component.html',
	styleUrls: ['./header-bar.component.css'],
	changeDetection: ChangeDetectionStrategy.Eager,
	standalone: false
})
export class HeaderBarComponent {
	constructor(private themeService: ThemeService) {}
	@Input() title: string = '';

	isDarkMode(): boolean {
		return this.themeService.isDark;
	}
	toggleTheme() {
		this.themeService.toggleColorTheme();
	}
}
