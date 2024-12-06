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
}
