import { Component, Input, ChangeDetectionStrategy } from '@angular/core';
import { ThemeService } from 'src/app/services/theme/theme.service';
import { RouterLink } from '@angular/router';
import { MatIcon } from '@angular/material/icon';

@Component({
	selector: 'app-header-bar',
	templateUrl: './header-bar.component.html',
	styleUrls: ['./header-bar.component.css'],
	changeDetection: ChangeDetectionStrategy.Eager,
	imports: [RouterLink, MatIcon]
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
