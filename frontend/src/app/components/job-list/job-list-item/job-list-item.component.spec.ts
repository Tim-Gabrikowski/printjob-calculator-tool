import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { JobListItemComponent } from './job-list-item.component';

describe('JobListItemComponent', () => {
  let component: JobListItemComponent;
  let fixture: ComponentFixture<JobListItemComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
	imports: [JobListItemComponent],
	providers: [provideRouter([])]
});
    fixture = TestBed.createComponent(JobListItemComponent);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('job', { id: 'j1', name: 'Job', recipient: 'Someone', status: 'queued', buildplates: [] });
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
