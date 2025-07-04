import { IMaterial, ISpool } from '@ctypes/interfaces';
import { Model, DataTypes } from 'sequelize';
import type { Sequelize } from 'sequelize';

export class Spool extends Model implements ISpool {
	public id!: number;
	public material?: IMaterial;
	public fullWeight!: number;
	public emptyWeight!: number;
	public currentWeight!: number;

	static initModel(sequelize: Sequelize) {
		Spool.init(
			{
				id: {
					type: DataTypes.INTEGER,
					autoIncrement: true,
					allowNull: false,
					primaryKey: true,
				},
				fullWeight: {
					type: DataTypes.INTEGER,
					allowNull: false,
					defaultValue: 0,
				},
				emptyWeight: {
					type: DataTypes.INTEGER,
					allowNull: false,
					defaultValue: 0,
				},
				currentWeight: {
					type: DataTypes.INTEGER,
					allowNull: false,
					defaultValue: 0,
				},
			},
			{ sequelize, modelName: 'spool', initialAutoIncrement: '1111' }
		);
	}
}
