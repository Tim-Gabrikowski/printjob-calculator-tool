import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BuildplateEditorComponent } from './buildplate-editor.component';

describe('BuildplateEditorComponent', () => {
  let component: BuildplateEditorComponent;
  let fixture: ComponentFixture<BuildplateEditorComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [BuildplateEditorComponent]
    });
    fixture = TestBed.createComponent(BuildplateEditorComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
