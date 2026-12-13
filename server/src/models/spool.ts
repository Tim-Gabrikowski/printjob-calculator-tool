import type { Spool as SpoolAttributes } from '@printjob/shared';
import { DataTypes, Model, type Optional, type Sequelize } from 'sequelize';
import type { Material } from './material';

type SpoolCreationAttributes = Optional<
	SpoolAttributes,
	| 'id'
	| 'fullWeight'
	| 'emptyWeight'
	| 'currentWeight'
	| 'createdAt'
	| 'updatedAt'
>;

export class Spool
	extends Model<SpoolAttributes, SpoolCreationAttributes>
	implements SpoolAttributes
{
	declare id: number;
	declare materialId: string | null;
	declare fullWeight: number;
	declare emptyWeight: number;
	declare currentWeight: number;
	declare createdAt: Date;
	declare updatedAt: Date;

	// association, present when included
	declare material?: Material | null;

	static initModel(sequelize: Sequelize) {
		Spool.init(
			{
				id: {
					type: DataTypes.INTEGER,
					autoIncrement: true,
					allowNull: false,
					primaryKey: true,
				},
				// FK of Spool.belongsTo(Material), declared here for typing
				materialId: {
					type: DataTypes.UUID,
					allowNull: true,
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
				createdAt: { type: DataTypes.DATE, allowNull: false },
				updatedAt: { type: DataTypes.DATE, allowNull: false },
			},
			{ sequelize, modelName: 'spool', initialAutoIncrement: '1111' }
		);
	}
}
