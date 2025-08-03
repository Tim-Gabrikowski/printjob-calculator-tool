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
import { CentsConverter } from './pipes/CentsConverter/centsConverter.pipe';
import { NewJobPopupComponent } from './components/new-job-popup/new-job-popup.component';
import { ReactiveFormsModule } from '@angular/forms';
import { EditJobPopupComponent } from './components/edit-job-popup/edit-job-popup.component';
import { BuildplateEditorComponent } from './components/buildplate-editor/buildplate-editor.component';
import { MaterialListComponent } from './components/material-list/material-list.component';
import { MaterialListItemComponent } from './components/material-list/material-list-item/material-list-item.component';
import { NewMaterialPopupComponent } from './components/new-material-popup/new-material-popup.component';
import { EditMaterialPopupComponent } from './components/edit-material-popup/edit-material-popup.component';
import { SpoolPopupComponent } from './components/spool-popup/spool-popup.component';
import { SpoolItemComponent } from './components/spool-popup/spool-item/spool-item.component';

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
		CentsConverter,
		NewJobPopupComponent,
		EditJobPopupComponent,
		BuildplateEditorComponent,
		MaterialListComponent,
		MaterialListItemComponent,
		NewMaterialPopupComponent,
		EditMaterialPopupComponent,
  SpoolPopupComponent,
  SpoolItemComponent,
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
