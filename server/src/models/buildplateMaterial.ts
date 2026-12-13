import type { BuildplateMaterial as BuildplateMaterialAttributes } from '@printjob/shared';
import { DataTypes, Model, type Optional, type Sequelize } from 'sequelize';

type BuildplateMaterialCreationAttributes = Optional<
	BuildplateMaterialAttributes,
	'amount' | 'createdAt' | 'updatedAt'
>;

/** Join table of Buildplate <-> Material (composite primary key). */
export class BuildplateMaterial
	extends Model<BuildplateMaterialAttributes, BuildplateMaterialCreationAttributes>
	implements BuildplateMaterialAttributes
{
	declare buildplateId: string;
	declare materialId: string;
	declare amount: number;
	declare createdAt: Date;
	declare updatedAt: Date;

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
				createdAt: { type: DataTypes.DATE, allowNull: false },
				updatedAt: { type: DataTypes.DATE, allowNull: false },
			},
			{ sequelize, modelName: 'buildplateMaterial' }
		);
	}
}
