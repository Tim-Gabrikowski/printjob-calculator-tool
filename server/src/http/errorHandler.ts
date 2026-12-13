import type { ErrorRequestHandler, RequestHandler } from 'express';
import type { ApiErrorBody } from '@printjob/shared';
import { HttpError, NotFoundError, ResponseValidationError } from './errors';

/** Catch-all for requests that no route matched. */
export const notFoundHandler: RequestHandler = (req) => {
	throw new NotFoundError(`Route ${req.method} ${req.path}`);
};

/** Errors from body-parser and similar middleware carry an HTTP status. */
function clientErrorStatus(err: unknown): number | undefined {
	if (typeof err !== 'object' || err === null) return undefined;
	const status = (err as { status?: unknown }).status;
	return typeof status === 'number' && status >= 400 && status < 500
		? status
		: undefined;
}

/** Turns every error into the shared ApiErrorBody JSON format. */
export const errorHandler: ErrorRequestHandler = (err, _req, res, next) => {
	if (res.headersSent) {
		next(err);
		return;
	}

	let status: number;
	let body: ApiErrorBody;

	if (err instanceof HttpError) {
		status = err.status;
		body = { error: { code: err.code, message: err.message, ...err.details } };
	} else if (clientErrorStatus(err) !== undefined) {
		status = clientErrorStatus(err)!;
		body = { error: { code: 'BAD_REQUEST', message: (err as Error).message } };
	} else {
		if (err instanceof ResponseValidationError) {
			console.error(err.message, JSON.stringify(err.error.issues));
		} else {
			console.error(err);
		}
		status = 500;
		body = { error: { code: 'INTERNAL', message: 'Internal server error' } };
	}

	res.status(status).json(body);
};
