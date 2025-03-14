import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EditMaterialPopupComponent } from './edit-material-popup.component';

describe('EditMaterialPopupComponent', () => {
  let component: EditMaterialPopupComponent;
  let fixture: ComponentFixture<EditMaterialPopupComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [EditMaterialPopupComponent]
    });
    fixture = TestBed.createComponent(EditMaterialPopupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
