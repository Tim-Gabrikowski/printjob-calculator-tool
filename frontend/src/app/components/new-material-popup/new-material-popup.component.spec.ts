import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NewMaterialPopupComponent } from './new-material-popup.component';

describe('NewMaterialPopupComponent', () => {
  let component: NewMaterialPopupComponent;
  let fixture: ComponentFixture<NewMaterialPopupComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [NewMaterialPopupComponent]
    });
    fixture = TestBed.createComponent(NewMaterialPopupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
