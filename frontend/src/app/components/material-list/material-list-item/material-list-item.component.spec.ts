import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MaterialListItemComponent } from './material-list-item.component';

describe('MaterialListItemComponent', () => {
  let component: MaterialListItemComponent;
  let fixture: ComponentFixture<MaterialListItemComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [MaterialListItemComponent]
    });
    fixture = TestBed.createComponent(MaterialListItemComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
