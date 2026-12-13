import { TestBed } from '@angular/core/testing';
import type { JobDetail } from '@printjob/shared';

import { JobCostComponent } from './job-cost.component';

describe('JobCostComponent', () => {
	it('shows the total of the job', () => {
		const fixture = TestBed.createComponent(JobCostComponent);
		fixture.componentRef.setInput('job', {
			buildplates: [],
			costCalculation: { totalJobCost: 1234 },
		} as unknown as JobDetail);
		fixture.detectChanges();

		const total = fixture.nativeElement.querySelector('.total .sum');
		expect(total.textContent).toContain('12.34');
	});
});
