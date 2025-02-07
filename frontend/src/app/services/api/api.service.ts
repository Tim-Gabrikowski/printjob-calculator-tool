import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from 'src/environments/environment';
import { IJob } from '@ctypes/interfaces';
import { lastValueFrom } from 'rxjs';

@Injectable({
	providedIn: 'root',
})
export class ApiService {
	constructor(private http: HttpClient) {}

	apiUrl = environment.apiUrl;

	getJobList(): Promise<IJob[]> {
		return lastValueFrom(this.http.get<IJob[]>(this.apiUrl + '/jobs'));
	}
	getJob(uuid: string): Promise<IJob> {
		return lastValueFrom(
			this.http.get<IJob>(this.apiUrl + '/jobs/' + uuid)
		);
	}
	createJob(name: string, recipient: string): Promise<IJob> {
		return lastValueFrom(
			this.http.post<IJob>(this.apiUrl + '/jobs', {
				name,
				recipient,
			})
		);
	}
	updateJob(job: IJob): Promise<IJob> {
		return lastValueFrom(
			this.http.put<IJob>(this.apiUrl + '/jobs', {
				id: job.id,
				name: job.name,
				recipient: job.recipient,
				status: job.status,
			})
		);
	}
}
