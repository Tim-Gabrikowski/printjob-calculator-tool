import * as z from 'zod';

export const ApiErrorCodeSchema = z.enum([
	/** Malformed request, e.g. invalid JSON. */
	'BAD_REQUEST',
	/** Request params/query/body do not match the contract. */
	'VALIDATION_ERROR',
	'NOT_FOUND',
	/** The request does not fit the current state of the resource. */
	'CONFLICT',
	'INTERNAL',
]);

export const RequestPartSchema = z.enum(['params', 'query', 'body']);

export const ApiIssueSchema = z.object({
	path: z.array(z.union([z.string(), z.number()])),
	message: z.string(),
	code: z.string(),
});

/** Body of every non-2xx response. */
export const ApiErrorSchema = z.object({
	error: z.object({
		code: ApiErrorCodeSchema,
		message: z.string(),
		/** Which part of the request failed validation. */
		location: RequestPartSchema.optional(),
		issues: z.array(ApiIssueSchema).optional(),
	}),
});

export type ApiErrorCode = z.output<typeof ApiErrorCodeSchema>;
export type RequestPart = z.output<typeof RequestPartSchema>;
export type ApiIssue = z.output<typeof ApiIssueSchema>;
export type ApiErrorBody = z.output<typeof ApiErrorSchema>;

/** Converts zod issues into the transferable ApiIssue form. */
export function toApiIssues(error: z.ZodError): ApiIssue[] {
	return error.issues.map((issue) => ({
		path: issue.path.map((p) => (typeof p === 'number' ? p : String(p))),
		message: issue.message,
		code: issue.code,
	}));
}
