import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SpoolItemComponent } from './spool-item.component';

describe('SpoolItemComponent', () => {
  let component: SpoolItemComponent;
  let fixture: ComponentFixture<SpoolItemComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [SpoolItemComponent]
    });
    fixture = TestBed.createComponent(SpoolItemComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
