import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from 'src/environments/environment';
import { IBuildplate, IJob, IMaterial, ISpool } from '@ctypes/interfaces';
import { last, lastValueFrom } from 'rxjs';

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
	createPlate(jobId: string, plate: IBuildplate): Promise<IBuildplate> {
		return lastValueFrom(
			this.http.post<IBuildplate>(this.apiUrl + '/plates', {
				name: plate.name,
				description: plate.description,
				count: plate.count,
				printed: plate.printed,
				printTime: plate.printTime,
				jobId: jobId,
			})
		);
	}
	updatePlate(plate: IBuildplate): Promise<IBuildplate> {
		return lastValueFrom(
			this.http.put<IBuildplate>(this.apiUrl + '/plates', plate)
		);
	}
	deletePlate(plate: IBuildplate): Promise<any> {
		return lastValueFrom(this.http.delete(this.apiUrl + '/plates/' + plate!.id!));

	}
	getMaterials(): Promise<IMaterial[]> {
		return lastValueFrom(
			this.http.get<IMaterial[]>(this.apiUrl + '/materials')
		);
	}
	createMaterial(mat: IMaterial): Promise<IMaterial> {
		return lastValueFrom(
			this.http.post<IMaterial>(this.apiUrl + '/materials', mat)
		);
	}
	updateMaterial(mat: IMaterial): Promise<IMaterial> {
		return lastValueFrom(
			this.http.put<IMaterial>(this.apiUrl + '/materials', mat)
		);
	}
	deleteMaterial(uuid: string) {
		return lastValueFrom(
			this.http.delete(this.apiUrl + '/materials/' + uuid)
		);
	}
	assignMaterial(plateId: string, materialId: string, amount: number) {
		return lastValueFrom(
			this.http.post(
				this.apiUrl +
					'/plates/' +
					plateId +
					'/material/' +
					materialId +
					'?amount=' +
					amount,
				{}
			)
		);
	}
	unassignMaterial(plateId: string, materialId: string) {
		return lastValueFrom(
			this.http.delete(
				this.apiUrl + '/plates/' + plateId + '/material/' + materialId,
				{}
			)
		);
	}
	updateAssignment(plateId: string, materialId: string, amount: number) {
		return lastValueFrom(
			this.http.put(
				this.apiUrl +
					'/plates/' +
					plateId +
					'/material/' +
					materialId +
					'?amount=' +
					amount,
				{}
			)
		);
	}
	getSpools(): Promise<ISpool[]> {
		return lastValueFrom(this.http.get<ISpool[]>(this.apiUrl + '/spools'));
	}
	getSpool(id: number): Promise<ISpool> {
		return lastValueFrom(
			this.http.get<ISpool>(this.apiUrl + '/spools/' + id)
		);
	}
	createSpool(
		materialId: string,
		fullWeight: number,
		emptyWeight: number,
		currentWeight: number
	): Promise<ISpool> {
		return lastValueFrom(
			this.http.post<ISpool>(this.apiUrl + '/spools', {
				materialId,
				fullWeight,
				emptyWeight,
				currentWeight,
			})
		);
	}
	updateSpool(spool: ISpool): Promise<ISpool> {
		return lastValueFrom(
			this.http.put<ISpool>(this.apiUrl + '/spools', spool)
		);
	}
	deleteSpool(id: number): Promise<void> {
		return lastValueFrom(
			this.http.delete<void>(this.apiUrl + '/spools/' + id)
		);
	}
}
