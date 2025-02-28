import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { JobListComponent } from './components/job-list/job-list.component';
import { NotFoundComponent } from './components/not-found/not-found.component';
import { ErrorPageComponent } from './components/error-page/error-page.component';
import { JobDetailComponent } from './components/job-detail/job-detail.component';
import { MaterialListComponent } from './components/material-list/material-list.component';

const routes: Routes = [
	{ path: '', component: JobListComponent },
	{ path: 'materials', component: MaterialListComponent },
	{ path: 'job/:uuid', component: JobDetailComponent },
	{ path: 'not-found', component: NotFoundComponent },
	{ path: 'error', component: ErrorPageComponent },
	{ path: '**', redirectTo: 'not-found' },
];

@NgModule({
	imports: [RouterModule.forRoot(routes)],
	exports: [RouterModule],
})
export class AppRoutingModule {}
