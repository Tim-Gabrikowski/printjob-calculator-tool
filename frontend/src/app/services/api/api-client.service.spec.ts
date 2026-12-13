import { provideHttpClient } from '@angular/common/http';
import {
	HttpTestingController,
	provideHttpClientTesting,
} from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { contracts, type SpoolForms } from '@printjob/shared';
import { environment } from 'src/environments/environment';
import { ApiClient } from './api-client.service';
import {
	ApiRequestError,
	ApiRequestValidationError,
	ApiResponseValidationError,
} from './api-errors';

const ID = '67b4ff68-b45a-42c7-a34c-bdc05a97eeb1';
const row = {
	id: ID,
	createdAt: '2026-12-13T11:57:28.000Z',
	updatedAt: '2026-12-13T11:57:28.000Z',
};
const entry = { ...row, key: 'x', name: 'x', discontinued: false };
const spool = {
	...row,
	id: 1111,
	colorId: ID,
	form: 'spool',
	opened: false,
	emptyWeight: 250,
	fullWeight: 1250,
	currentWeight: 1250,
	priceCents: 2000,
	location: null,
	color: {
		...entry,
		typeId: ID,
		hex: '000000',
		type: {
			...entry,
			vendorId: ID,
			spoolPriceCents: 2000,
			spoolBulkPriceCents: null,
			refillPriceCents: null,
			refillBulkPriceCents: null,
			netWeight: 1000,
			spoolWeight: 250,
			refillWeight: 40,
			vendor: entry,
		},
	},
};

describe('ApiClient', () => {
	let client: ApiClient;
	let http: HttpTestingController;

	beforeEach(() => {
		TestBed.configureTestingModule({
			providers: [provideHttpClient(), provideHttpClientTesting()],
		});
		client = TestBed.inject(ApiClient);
		http = TestBed.inject(HttpTestingController);
	});

	afterEach(() => http.verify());

	it('fills path params and parses the response', async () => {
		const result = client.request(contracts.spools.get, {
			params: { id: 1111 },
		});
		const req = http.expectOne(`${environment.apiUrl}/spools/1111`);
		expect(req.request.method).toBe('GET');
		req.flush(spool);

		const found = await result;
		expect(found.createdAt).toBeInstanceOf(Date);
		expect(found.color.type.vendor.name).toBe('x');
	});

	it('sends the validated body and strips unknown fields', async () => {
		const result = client.request(contracts.spools.update, {
			params: { id: 1111 },
			body: { opened: true, extra: true } as { opened: boolean },
		});
		const req = http.expectOne(`${environment.apiUrl}/spools/1111`);
		expect(req.request.method).toBe('PATCH');
		expect(req.request.body).toEqual({ opened: true });
		req.flush(spool);
		await result;
	});

	it('rejects an invalid body without sending it', async () => {
		await expect(
			client.request(contracts.spools.create, {
				body: { colorId: ID, form: 'box' as SpoolForms },
			})
		).rejects.toBeInstanceOf(ApiRequestValidationError);
		http.expectNone(`${environment.apiUrl}/spools`);
	});

	it('resolves to undefined for 204 responses', async () => {
		const result = client.request(contracts.spools.remove, {
			params: { id: 1111 },
		});
		http
			.expectOne(`${environment.apiUrl}/spools/1111`)
			.flush(null, { status: 204, statusText: 'No Content' });
		expect(await result).toBeUndefined();
	});

	it('throws ApiResponseValidationError for off-contract responses', async () => {
		const result = client.request(contracts.spools.list);
		http
			.expectOne(`${environment.apiUrl}/spools`)
			.flush([{ ...spool, currentWeight: 'oops' }]);
		await expect(result).rejects.toBeInstanceOf(ApiResponseValidationError);
	});

	it('maps error bodies to ApiRequestError', async () => {
		const result = client.request(contracts.jobs.get, {
			params: { id: ID },
		});
		http.expectOne(`${environment.apiUrl}/jobs/${ID}`).flush(
			{ error: { code: 'NOT_FOUND', message: 'Job not found' } },
			{ status: 404, statusText: 'Not Found' }
		);
		const error = await result.catch((e: unknown) => e);
		expect(error).toBeInstanceOf(ApiRequestError);
		expect(error).toMatchObject({
			status: 404,
			code: 'NOT_FOUND',
			message: 'Job not found',
		});
	});

	it('reports unreachable servers as NETWORK errors', async () => {
		const result = client.request(contracts.jobs.list);
		http
			.expectOne(`${environment.apiUrl}/jobs`)
			.error(new ProgressEvent('error'), { status: 0 });
		await expect(result).rejects.toMatchObject({ code: 'NETWORK', status: 0 });
	});
});
