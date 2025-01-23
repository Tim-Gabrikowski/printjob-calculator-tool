import { IBuildplateMaterial } from '@ctypes/interfaces';
import { Model, DataTypes } from 'sequelize';
import type { Sequelize } from 'sequelize';

export class BuildplateMaterial extends Model implements IBuildplateMaterial {
	public id?: string;
	public buildplateId!: string;
	public materialId!: string;
	public amount!: number;

	static initModel(sequelize: Sequelize) {
		BuildplateMaterial.init(
			{
				buildplateId: {
					type: DataTypes.UUID,
					allowNull: false,
				},
				materialId: {
					type: DataTypes.UUID,
					allowNull: false,
				},
				amount: {
					type: DataTypes.INTEGER,
					allowNull: false,
					defaultValue: 0,
				},
			},
			{ sequelize, modelName: 'buildplateMaterial' }
		);
	}
}
