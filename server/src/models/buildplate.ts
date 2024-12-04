import { Model, DataTypes } from 'sequelize';
import type { Sequelize } from 'sequelize';
import { Material } from './material';
import { Job } from './job';
import { IBuildplate } from '@ctypes/interfaces';

export class Buildplate extends Model implements IBuildplate {
	public id?: string;
	public description!: string | null;
	public extraInformation!: string | null;
	public count!: number;
	public printTime!: number;
	public totalMaterial!: number;
	public materials?: Material[];
	public job?: Job;

	static initModel(sequelize: Sequelize) {
		Buildplate.init(
			{
				id: {
					type: DataTypes.UUID,
					defaultValue: DataTypes.UUIDV4,
					primaryKey: true,
				},
				name: {
					type: DataTypes.STRING,
					allowNull: true,
				},
				description: {
					type: DataTypes.TEXT,
					allowNull: true,
				},
				count: {
					type: DataTypes.INTEGER,
					allowNull: false,
					defaultValue: 1,
				},
				printTime: {
					type: DataTypes.INTEGER,
					allowNull: false,
				},
				totalMaterial: {
					type: DataTypes.INTEGER,
					allowNull: false,
				},
			},
			{ sequelize, modelName: 'buildplate' }
		);
	}
}
