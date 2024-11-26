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
	}
	setThemeClass() {
		console.log('theme');
		if (this.isDark) {
			document.body.classList.add('dark-theme');
		} else {
			document.body.classList.remove('dark-theme');
		}
	}
}
