import { HttpErrorResponse } from '@angular/common/http';
import { AbstractControl, FormGroup } from '@angular/forms';
import {
	ApiErrorSchema,
	toApiIssues,
	type ApiErrorCode,
	type ApiIssue,
	type Contract,
	type RequestPart,
	type z,
} from '@printjob/shared';

const describe = (contract: Contract) => `${contract.method} ${contract.path}`;

/**
 * The server answered with an error status, or could not be reached
 * (status 0, code NETWORK). Carries the parsed ApiErrorBody if there is one.
 */
export class ApiRequestError extends Error {
	constructor(
		readonly contract: Contract,
		readonly status: number,
		readonly code: ApiErrorCode | 'NETWORK' | 'UNKNOWN',
		message: string,
		readonly issues: ApiIssue[] = [],
		readonly location?: RequestPart
	) {
		super(message);
		this.name = 'ApiRequestError';
	}

	static fromResponse(
		contract: Contract,
		response: HttpErrorResponse
	): ApiRequestError {
		const body = ApiErrorSchema.safeParse(response.error);
		if (body.success) {
			const { code, message, issues, location } = body.data.error;
			return new ApiRequestError(
				contract,
				response.status,
				code,
				message,
				issues,
				location
			);
		}
		if (response.status === 0) {
			return new ApiRequestError(
				contract,
				0,
				'NETWORK',
				`${describe(contract)}: server not reachable`
			);
		}
		return new ApiRequestError(
			contract,
			response.status,
			'UNKNOWN',
			response.message
		);
	}
}

/** The request body did not match the contract; nothing was sent. */
export class ApiRequestValidationError extends Error {
	readonly issues: ApiIssue[];

	constructor(
		readonly contract: Contract,
		readonly error: z.ZodError
	) {
		super(`${describe(contract)}: request body does not match the contract`);
		this.name = 'ApiRequestValidationError';
		this.issues = toApiIssues(error);
	}
}

/** The server's response did not match the contract. */
export class ApiResponseValidationError extends Error {
	constructor(
		readonly contract: Contract,
		readonly error: z.ZodError
	) {
		super(`${describe(contract)}: response does not match the contract`);
		this.name = 'ApiResponseValidationError';
	}
}

/**
 * Shows body validation issues of a failed request on the matching form
 * controls (as a `server` error with the message). `fieldMap` maps API
 * field names to control names where they differ.
 * Returns true if at least one issue was applied.
 */
export function applyServerErrors(
	form: FormGroup,
	error: unknown,
	fieldMap: Readonly<Record<string, string>> = {}
): boolean {
	const issues =
		error instanceof ApiRequestError && error.location === 'body'
			? error.issues
			: error instanceof ApiRequestValidationError
			? error.issues
			: [];

	let applied = false;
	for (const issue of issues) {
		const field = issue.path[0];
		if (field === undefined) continue;
		const control: AbstractControl | null = form.get(
			fieldMap[String(field)] ?? String(field)
		);
		if (!control) continue;
		control.setErrors({ ...control.errors, server: issue.message });
		control.markAsTouched();
		applied = true;
	}
	return applied;
}
