import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SpoolItemComponent } from './spool-item.component';

describe('SpoolItemComponent', () => {
  let component: SpoolItemComponent;
  let fixture: ComponentFixture<SpoolItemComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
	imports: [SpoolItemComponent]
});
    fixture = TestBed.createComponent(SpoolItemComponent);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('spool', { id: 1, materialId: 'm1', fullWeight: 1000, emptyWeight: 200, currentWeight: 600 });
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
