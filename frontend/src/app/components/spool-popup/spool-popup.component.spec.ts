import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SpoolPopupComponent } from './spool-popup.component';

describe('SpoolPopupComponent', () => {
  let component: SpoolPopupComponent;
  let fixture: ComponentFixture<SpoolPopupComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [SpoolPopupComponent]
    });
    fixture = TestBed.createComponent(SpoolPopupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
