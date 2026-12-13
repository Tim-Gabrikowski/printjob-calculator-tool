import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SpoolPopupComponent } from './spool-popup.component';

describe('SpoolPopupComponent', () => {
  let component: SpoolPopupComponent;
  let fixture: ComponentFixture<SpoolPopupComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
	imports: [SpoolPopupComponent]
});
    fixture = TestBed.createComponent(SpoolPopupComponent);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('material', { id: 'm1', vendor: 'generic', type: 'PLA', colorName: 'Black', colorHex: '000000', centsPerKilo: 2000, spools: [] });
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
