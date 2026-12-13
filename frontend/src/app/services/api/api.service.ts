import { inject, Injectable } from '@angular/core';
import {
	contracts,
	type Buildplate,
	type BuildplateCreate,
	type BuildplateUpdate,
	type BuildplateWithMaterials,
	type Job,
	type JobCreate,
	type JobDetail,
	type JobUpdate,
	type JobWithPlates,
	type Material,
	type MaterialCreate,
	type MaterialUpdate,
	type MaterialWithSpools,
	type Spool,
	type SpoolCreate,
	type SpoolUpdate,
	type SpoolWithMaterial,
} from '@printjob/shared';
import { ApiClient } from './api-client.service';

/**
 * Thin, typed facade over the REST API. All requests and responses are
 * validated against the shared contracts by ApiClient; failures reject
 * with the error classes from ./api-errors.
 */
@Injectable({
	providedIn: 'root',
})
export class ApiService {
	private readonly client = inject(ApiClient);

	// jobs
	getJobList(): Promise<JobWithPlates[]> {
		return this.client.request(contracts.jobs.list);
	}
	getJob(id: string): Promise<JobDetail> {
		return this.client.request(contracts.jobs.get, { params: { id } });
	}
	createJob(job: JobCreate): Promise<Job> {
		return this.client.request(contracts.jobs.create, { body: job });
	}
	updateJob(id: string, patch: JobUpdate): Promise<JobDetail> {
		return this.client.request(contracts.jobs.update, {
			params: { id },
			body: patch,
		});
	}

	// plates
	createPlate(plate: BuildplateCreate): Promise<Buildplate> {
		return this.client.request(contracts.plates.create, { body: plate });
	}
	updatePlate(id: string, patch: BuildplateUpdate): Promise<Buildplate> {
		return this.client.request(contracts.plates.update, {
			params: { id },
			body: patch,
		});
	}
	deletePlate(id: string): Promise<void> {
		return this.client.request(contracts.plates.remove, { params: { id } });
	}
	assignMaterial(
		plateId: string,
		materialId: string,
		amount: number
	): Promise<BuildplateWithMaterials> {
		return this.client.request(contracts.plates.addMaterial, {
			params: { id: plateId, materialId },
			body: { amount },
		});
	}
	updateAssignment(
		plateId: string,
		materialId: string,
		amount: number
	): Promise<BuildplateWithMaterials> {
		return this.client.request(contracts.plates.updateMaterial, {
			params: { id: plateId, materialId },
			body: { amount },
		});
	}
	unassignMaterial(plateId: string, materialId: string): Promise<void> {
		return this.client.request(contracts.plates.removeMaterial, {
			params: { id: plateId, materialId },
		});
	}

	// materials
	getMaterials(): Promise<MaterialWithSpools[]> {
		return this.client.request(contracts.materials.list);
	}
	createMaterial(material: MaterialCreate): Promise<Material> {
		return this.client.request(contracts.materials.create, {
			body: material,
		});
	}
	updateMaterial(id: string, patch: MaterialUpdate): Promise<Material> {
		return this.client.request(contracts.materials.update, {
			params: { id },
			body: patch,
		});
	}
	deleteMaterial(id: string): Promise<void> {
		return this.client.request(contracts.materials.remove, {
			params: { id },
		});
	}

	// spools
	getSpools(): Promise<SpoolWithMaterial[]> {
		return this.client.request(contracts.spools.list);
	}
	getSpool(id: number): Promise<SpoolWithMaterial> {
		return this.client.request(contracts.spools.get, { params: { id } });
	}
	createSpool(spool: SpoolCreate): Promise<Spool> {
		return this.client.request(contracts.spools.create, { body: spool });
	}
	updateSpool(id: number, patch: SpoolUpdate): Promise<Spool> {
		return this.client.request(contracts.spools.update, {
			params: { id },
			body: patch,
		});
	}
	deleteSpool(id: number): Promise<void> {
		return this.client.request(contracts.spools.remove, { params: { id } });
	}
}
