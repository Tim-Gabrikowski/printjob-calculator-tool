import { JobStates } from '@printjob/shared';

/** The translated name of a job state. */
export function jobStatusLabel(status: JobStates): string {
	switch (status) {
		case JobStates.QUEUED:
			return $localize`Queued`;
		case JobStates.PRINTING:
			return $localize`Printing`;
		case JobStates.DONE:
			return $localize`Done`;
		case JobStates.PAID:
			return $localize`Paid`;
	}
}
