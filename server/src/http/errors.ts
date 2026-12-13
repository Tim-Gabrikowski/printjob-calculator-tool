import {
	toApiIssues,
	type ApiErrorCode,
	type ApiIssue,
	type Contract,
	type RequestPart,
	type z,
} from '@printjob/shared';

/** An error that maps directly onto an HTTP error response. */
export class HttpError extends Error {
	constructor(
		readonly status: number,
		readonly code: ApiErrorCode,
		message: string,
		readonly details: { location?: RequestPart; issues?: ApiIssue[] } = {}
	) {
		super(message);
		this.name = 'HttpError';
	}
}

export class NotFoundError extends HttpError {
	constructor(what: string) {
		super(404, 'NOT_FOUND', `${what} not found`);
		this.name = 'NotFoundError';
	}
}

/** Params, query or body did not match the endpoint's contract (400). */
export class RequestValidationError extends HttpError {
	constructor(location: RequestPart, error: z.ZodError) {
		super(400, 'VALIDATION_ERROR', `Invalid request ${location}`, {
			location,
			issues: toApiIssues(error),
		});
		this.name = 'RequestValidationError';
	}
}

/**
 * A handler produced data that does not match the endpoint's response
 * schema. This is a server bug, so it becomes a 500 and the details are
 * only logged.
 */
export class ResponseValidationError extends Error {
	constructor(
		readonly contract: Contract,
		readonly error: z.ZodError
	) {
		super(
			`Response of ${contract.method} ${contract.path} does not match its contract`
		);
		this.name = 'ResponseValidationError';
	}
}
