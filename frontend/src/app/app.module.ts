import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { RouterModule } from '@angular/router';
import { HttpClientModule } from '@angular/common/http';
import { importProvidersFrom } from '@angular/core';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { HeaderBarComponent } from './components/header-bar/header-bar.component';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';
import { MatIconModule } from '@angular/material/icon';
import { DetailBarComponent } from './components/detail-bar/detail-bar.component';
import { JobListComponent } from './components/job-list/job-list.component';
import { NotFoundComponent } from './components/not-found/not-found.component';
import { ErrorPageComponent } from './components/error-page/error-page.component';
import { JobListItemComponent } from './components/job-list/job-list-item/job-list-item.component';
import { UuidPipe } from './pipes/uuid/uuid.pipe';
import { JobDetailComponent } from './components/job-detail/job-detail.component';
import { PriceStringPipe } from './pipes/priceString/price-string.pipe';
import { JobEditorComponent } from './components/job-editor/job-editor.component';
import { PlateCardComponent } from './components/job-editor/plate-card/plate-card.component';
import { NewJobPopupComponent } from './components/new-job-popup/new-job-popup.component';
import { ReactiveFormsModule } from '@angular/forms';

@NgModule({
	declarations: [
		AppComponent,
		HeaderBarComponent,
		DetailBarComponent,
		JobListComponent,
		NotFoundComponent,
		ErrorPageComponent,
		JobListItemComponent,
		UuidPipe,
		JobDetailComponent,
		PriceStringPipe,
		JobEditorComponent,
		PlateCardComponent,
		NewJobPopupComponent,
	],
	imports: [
		BrowserModule,
		RouterModule,
		AppRoutingModule,
		NoopAnimationsModule,
		MatIconModule,
		ReactiveFormsModule,
	],
	providers: [importProvidersFrom(HttpClientModule)],
	bootstrap: [AppComponent],
})
export class AppModule {}
