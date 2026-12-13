import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MaterialListItemComponent } from './material-list-item.component';

describe('MaterialListItemComponent', () => {
  let component: MaterialListItemComponent;
  let fixture: ComponentFixture<MaterialListItemComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
	imports: [MaterialListItemComponent]
});
    fixture = TestBed.createComponent(MaterialListItemComponent);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('material', { id: 'm1', vendor: 'generic', type: 'PLA', colorName: 'Black', colorHex: '000000', centsPerKilo: 2000, spools: [] });
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
