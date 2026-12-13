import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import {
	buildPath,
	type BodyInput,
	type Contract,
	type ParamsInput,
	type QueryInput,
	type ResponseOutput,
} from '@printjob/shared';
import { lastValueFrom } from 'rxjs';
import { environment } from 'src/environments/environment';
import {
	ApiRequestError,
	ApiRequestValidationError,
	ApiResponseValidationError,
} from './api-errors';

/** A request part is required exactly when the contract defines it. */
type Part<K extends string, V> = [V] extends [undefined]
	? { [P in K]?: undefined }
	: { [P in K]: V };

export type RequestOptions<C extends Contract> = Part<'params', ParamsInput<C>> &
	Part<'query', QueryInput<C>> &
	Part<'body', BodyInput<C>>;

type RequestArgs<C extends Contract> = {} extends RequestOptions<C>
	? [options?: RequestOptions<C>]
	: [options: RequestOptions<C>];

type QueryParams = Record<string, string | number | boolean>;

/**
 * Typed HTTP client for the shared API contracts: validates the request
 * body before sending, parses the response with the contract's schema and
 * turns failures into ApiRequestError / ApiRequestValidationError /
 * ApiResponseValidationError.
 */
@Injectable({ providedIn: 'root' })
export class ApiClient {
	private readonly http = inject(HttpClient);
	private readonly baseUrl = environment.apiUrl;

	async request<const C extends Contract>(
		contract: C,
		...[options]: RequestArgs<C>
	): Promise<ResponseOutput<C>> {
		const { params, query, body } = (options ?? {}) as {
			params?: Record<string, unknown>;
			query?: QueryParams;
			body?: unknown;
		};
		const url = this.baseUrl + buildPath(contract.path, params);

		let payload: unknown = undefined;
		if (contract.body) {
			const parsedBody = contract.body.safeParse(body);
			if (!parsedBody.success) {
				throw new ApiRequestValidationError(contract, parsedBody.error);
			}
			payload = parsedBody.data;
		}

		let raw: unknown;
		try {
			raw = await lastValueFrom(
				this.http.request(contract.method, url, {
					body: payload,
					params: query,
					responseType: 'json',
				})
			);
		} catch (err) {
			if (err instanceof HttpErrorResponse) {
				throw ApiRequestError.fromResponse(contract, err);
			}
			throw err;
		}

		if (contract.response === null) {
			return undefined as ResponseOutput<C>;
		}
		const parsed = contract.response.safeParse(raw);
		if (!parsed.success) {
			const error = new ApiResponseValidationError(contract, parsed.error);
			console.error(error.message, parsed.error.issues);
			throw error;
		}
		return parsed.data as ResponseOutput<C>;
	}
}
