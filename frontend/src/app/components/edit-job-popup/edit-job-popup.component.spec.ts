import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EditJobPopupComponent } from './edit-job-popup.component';

describe('EditJobPopupComponent', () => {
	let component: EditJobPopupComponent;
	let fixture: ComponentFixture<EditJobPopupComponent>;

	beforeEach(() => {
		TestBed.configureTestingModule({
	imports: [EditJobPopupComponent],
});
		fixture = TestBed.createComponent(EditJobPopupComponent);
		component = fixture.componentInstance;
		fixture.componentRef.setInput('job', { id: 'j1', name: 'Job', recipient: 'Someone', status: 'queued' });
		fixture.detectChanges();
	});

	it('should create', () => {
		expect(component).toBeTruthy();
	});
});
