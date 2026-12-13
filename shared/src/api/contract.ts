import type { z } from 'zod';

export type HttpMethod = 'GET' | 'POST' | 'PATCH' | 'DELETE';

/** Describes one HTTP endpoint: where it lives and what goes in and out. */
export interface Contract {
	readonly method: HttpMethod;
	/** Express-style path, e.g. `/plates/:id/materials/:materialId`. */
	readonly path: string;
	readonly params?: z.ZodType;
	readonly query?: z.ZodType;
	readonly body?: z.ZodType;
	/** Schema of the JSON response body, or `null` for 204 No Content. */
	readonly response: z.ZodType | null;
}

/** Identity helper that keeps the literal type of a contract. */
export const contract = <const C extends Contract>(c: C): C => c;

type Input<S> = S extends z.ZodType ? z.input<S> : undefined;
type Output<S> = S extends z.ZodType ? z.output<S> : undefined;
type Part<C, K extends string> = C extends { readonly [P in K]: infer S } ? S : undefined;

// What a client sends (schema input types)
export type ParamsInput<C extends Contract> = Input<Part<C, 'params'>>;
export type QueryInput<C extends Contract> = Input<Part<C, 'query'>>;
export type BodyInput<C extends Contract> = Input<Part<C, 'body'>>;

// What a server handler receives after parsing (schema output types)
export type ParamsOutput<C extends Contract> = Output<Part<C, 'params'>>;
export type QueryOutput<C extends Contract> = Output<Part<C, 'query'>>;
export type BodyOutput<C extends Contract> = Output<Part<C, 'body'>>;

/** What a server handler returns, before response serialization. */
export type ResponseInput<C extends Contract> = C['response'] extends z.ZodType
	? z.input<C['response']>
	: void;
/** What a client gets after parsing the response. */
export type ResponseOutput<C extends Contract> = C['response'] extends z.ZodType
	? z.output<C['response']>
	: void;

/**
 * Fills `:name` placeholders of a contract path.
 * Throws if a placeholder has no value.
 */
export function buildPath(
	path: string,
	params?: Readonly<Record<string, unknown>>
): string {
	return path.replace(/:([A-Za-z_]\w*)/g, (_, key: string) => {
		const value = params?.[key];
		if (value === undefined || value === null) {
			throw new Error(`Missing path parameter "${key}" for ${path}`);
		}
		return encodeURIComponent(String(value));
	});
}
