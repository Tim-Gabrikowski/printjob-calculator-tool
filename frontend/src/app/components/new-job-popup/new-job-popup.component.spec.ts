import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NewJobPopupComponent } from './new-job-popup.component';

describe('NewJobPopupComponent', () => {
  let component: NewJobPopupComponent;
  let fixture: ComponentFixture<NewJobPopupComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [NewJobPopupComponent]
    });
    fixture = TestBed.createComponent(NewJobPopupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
