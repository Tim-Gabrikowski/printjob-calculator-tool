import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { RouterModule } from '@angular/router';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { HeaderBarComponent } from './components/header-bar/header-bar.component';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';
import { MatIconModule } from '@angular/material/icon';
import { DetailBarComponent } from './components/detail-bar/detail-bar.component';
import { JobListComponent } from './components/job-list/job-list.component';

@NgModule({
	declarations: [
		AppComponent,
		HeaderBarComponent,
		DetailBarComponent,
		JobListComponent,
	],
	imports: [
		BrowserModule,
		RouterModule,
		AppRoutingModule,
		NoopAnimationsModule,
		MatIconModule,
	],
	providers: [],
	bootstrap: [AppComponent],
})
export class AppModule {}
