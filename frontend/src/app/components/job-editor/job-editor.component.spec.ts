import { ComponentFixture, TestBed } from '@angular/core/testing';

import { JobEditorComponent } from './job-editor.component';

describe('JobEditorComponent', () => {
  let component: JobEditorComponent;
  let fixture: ComponentFixture<JobEditorComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [JobEditorComponent]
    });
    fixture = TestBed.createComponent(JobEditorComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
