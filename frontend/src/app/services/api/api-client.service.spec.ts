import { provideHttpClient } from '@angular/common/http';
import {
	HttpTestingController,
	provideHttpClientTesting,
} from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { contracts } from '@printjob/shared';
import { environment } from 'src/environments/environment';
import { ApiClient } from './api-client.service';
import {
	ApiRequestError,
	ApiRequestValidationError,
	ApiResponseValidationError,
} from './api-errors';

const MATERIAL_ID = '67b4ff68-b45a-42c7-a34c-bdc05a97eeb1';
const material = {
	id: MATERIAL_ID,
	vendor: 'generic',
	type: 'PLA',
	colorName: 'Black',
	colorHex: '000000',
	centsPerKilo: 2000,
	createdAt: '2026-12-13T11:57:28.000Z',
	updatedAt: '2026-12-13T11:57:28.000Z',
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
		const result = client.request(contracts.materials.get, {
			params: { id: MATERIAL_ID },
		});
		const req = http.expectOne(`${environment.apiUrl}/materials/${MATERIAL_ID}`);
		expect(req.request.method).toBe('GET');
		req.flush({ ...material, spools: [] });

		const mat = await result;
		expect(mat.createdAt).toBeInstanceOf(Date);
		expect(mat.spools).toEqual([]);
	});

	it('sends the validated body and strips unknown fields', async () => {
		const result = client.request(contracts.materials.update, {
			params: { id: MATERIAL_ID },
			body: { vendor: 'X', extra: true } as { vendor: string },
		});
		const req = http.expectOne(`${environment.apiUrl}/materials/${MATERIAL_ID}`);
		expect(req.request.method).toBe('PATCH');
		expect(req.request.body).toEqual({ vendor: 'X' });
		req.flush(material);
		await result;
	});

	it('rejects an invalid body without sending it', async () => {
		await expect(
			client.request(contracts.materials.create, {
				body: { centsPerKilo: 'x' as unknown as number },
			})
		).rejects.toBeInstanceOf(ApiRequestValidationError);
		http.expectNone(`${environment.apiUrl}/materials`);
	});

	it('resolves to undefined for 204 responses', async () => {
		const result = client.request(contracts.materials.remove, {
			params: { id: MATERIAL_ID },
		});
		http
			.expectOne(`${environment.apiUrl}/materials/${MATERIAL_ID}`)
			.flush(null, { status: 204, statusText: 'No Content' });
		expect(await result).toBeUndefined();
	});

	it('throws ApiResponseValidationError for off-contract responses', async () => {
		const result = client.request(contracts.materials.list);
		http
			.expectOne(`${environment.apiUrl}/materials`)
			.flush([{ ...material, centsPerKilo: 'oops' }]);
		await expect(result).rejects.toBeInstanceOf(ApiResponseValidationError);
	});

	it('maps error bodies to ApiRequestError', async () => {
		const result = client.request(contracts.jobs.get, {
			params: { id: MATERIAL_ID },
		});
		http.expectOne(`${environment.apiUrl}/jobs/${MATERIAL_ID}`).flush(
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
