import { IMaterial } from '@ctypes/interfaces';
import { Model, DataTypes } from 'sequelize';
import type { Sequelize } from 'sequelize';
import { BuildplateMaterial } from './buildplateMaterial';

export class Material extends Model implements IMaterial {
	public id!: string;
	public vendor!: string;
	public type!: string;
	public colorName!: string;
	public colorHex!: string;
	public centsPerGram!: number;
	public buildplateMaterial?: BuildplateMaterial;

	static initModel(sequelize: Sequelize) {
		Material.init(
			{
				id: {
					type: DataTypes.UUID,
					defaultValue: DataTypes.UUIDV4,
					primaryKey: true,
				},
				vendor: {
					type: DataTypes.STRING,
					allowNull: false,
					defaultValue: 'generic',
				},
				type: {
					type: DataTypes.STRING,
					allowNull: false,
					defaultValue: 'PLA',
				},
				colorName: {
					type: DataTypes.STRING,
					allowNull: false,
					defaultValue: 'BLACK',
				},
				colorHex: {
					type: DataTypes.STRING,
					allowNull: false,
					defaultValue: '000000',
				},
				centsPerGram: {
					type: DataTypes.INTEGER,
					allowNull: false,
				},
			},
			{ sequelize, modelName: 'material' }
		);
	}
}
