import { JobStates } from '@ctypes/enums';
import { IJob } from '@ctypes/interfaces';
import { Model, DataTypes } from 'sequelize';
import type { Sequelize } from 'sequelize';
import { Buildplate } from './buildplate';

export class Job extends Model implements IJob {
	public id?: string;
	public name!: string;
	public recipient!: string;
	public status!: JobStates;
	public fileId?: string;
	public buildplates?: Buildplate[];

	static initModel(sequelize: Sequelize) {
		Job.init(
			{
				id: {
					type: DataTypes.UUID,
					defaultValue: DataTypes.UUIDV4,
					primaryKey: true,
				},
				name: {
					type: DataTypes.STRING,
					allowNull: false,
				},
				recipient: {
					type: DataTypes.STRING,
					allowNull: false,
				},
				status: {
					type: DataTypes.ENUM(...Object.values(JobStates)),
					allowNull: false,
				},
				fileId: {
					type: DataTypes.UUID,
					allowNull: true,
				},
			},
			{ sequelize, modelName: 'job' }
		);
	}
}
