import { Routes } from '@angular/router';
import { JobListComponent } from './components/job-list/job-list.component';
import { NotFoundComponent } from './components/not-found/not-found.component';
import { ErrorPageComponent } from './components/error-page/error-page.component';
import { JobDetailComponent } from './components/job-detail/job-detail.component';
import { SpoolListComponent } from './components/spool-list/spool-list.component';

export const routes: Routes = [
	{ path: '', component: JobListComponent },
	{ path: 'materials', component: SpoolListComponent },
	{ path: 'job/:uuid', component: JobDetailComponent },
	{ path: 'not-found', component: NotFoundComponent },
	{ path: 'error', component: ErrorPageComponent },
	{ path: '**', redirectTo: 'not-found' },
];
