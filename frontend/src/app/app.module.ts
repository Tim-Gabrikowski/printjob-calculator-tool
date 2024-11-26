import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { HeaderBarComponent } from './components/header-bar/header-bar.component';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';
import { MatIconModule } from '@angular/material/icon';
import { DetailBarComponent } from './components/detail-bar/detail-bar.component';

@NgModule({
	declarations: [AppComponent, HeaderBarComponent, DetailBarComponent],
	imports: [
		BrowserModule,
		AppRoutingModule,
		NoopAnimationsModule,
		MatIconModule,
	],
	providers: [],
	bootstrap: [AppComponent],
})
export class AppModule {}
