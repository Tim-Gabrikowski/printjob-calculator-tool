import type { BuildplateColor as BuildplateColorAttributes } from '@printjob/shared';
import { DataTypes, Model, type Optional, type Sequelize } from 'sequelize';

type BuildplateColorCreationAttributes = Optional<
	BuildplateColorAttributes,
	'amount' | 'createdAt' | 'updatedAt'
>;

/** Join table of Buildplate <-> FilamentColor (composite primary key). */
export class BuildplateColor
	extends Model<BuildplateColorAttributes, BuildplateColorCreationAttributes>
	implements BuildplateColorAttributes
{
	declare buildplateId: string;
	declare colorId: string;
	declare amount: number;
	declare createdAt: Date;
	declare updatedAt: Date;

	static initModel(sequelize: Sequelize) {
		BuildplateColor.init(
			{
				buildplateId: {
					type: DataTypes.UUID,
					allowNull: false,
				},
				colorId: {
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
			{ sequelize, modelName: 'buildplateColor' }
		);
	}
}
