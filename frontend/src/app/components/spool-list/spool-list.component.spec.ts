import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SpoolListComponent } from './spool-list.component';

describe('SpoolListComponent', () => {
	let component: SpoolListComponent;
	let fixture: ComponentFixture<SpoolListComponent>;

	beforeEach(() => {
		TestBed.configureTestingModule({
			imports: [SpoolListComponent],
		});
		fixture = TestBed.createComponent(SpoolListComponent);
		component = fixture.componentInstance;
	});

	it('should create', () => {
		expect(component).toBeTruthy();
	});
});
