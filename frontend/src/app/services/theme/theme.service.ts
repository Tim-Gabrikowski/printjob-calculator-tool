import { Injectable } from '@angular/core';

@Injectable({
	providedIn: 'root',
})
export class ThemeService {
	constructor() {}

	isDark: boolean = false;

	toggleColorTheme() {
		this.isDark = !this.isDark;
		this.setThemeClass();
		this.saveCurrentTheme();
	}
	setThemeClass() {
		if (this.isDark) {
			document.body.classList.add('dark-theme');
		} else {
			document.body.classList.remove('dark-theme');
		}
	}
	saveCurrentTheme() {
		localStorage.setItem('theme.isDark', this.isDark.toString());
	}
	setToUserPref() {
		this.isDark = this.getLocalTheme();
		this.setThemeClass();
	}
	getLocalTheme(): boolean {
		return localStorage.getItem('theme.isDark') == 'true';
	}
}
