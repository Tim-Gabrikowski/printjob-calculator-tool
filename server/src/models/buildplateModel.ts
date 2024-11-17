import { Model, DataTypes } from "sequelize";
import type { Sequelize } from "sequelize";

export class BuildplateModel extends Model {
	public buildplateId!: string;
	public modelId!: string;
	public count!: number;

	static initModel(sequelize: Sequelize) {
		BuildplateModel.init(
			{
				buildplateId: {
					type: DataTypes.UUID,
					allowNull: false,
				},
				modelId: {
					type: DataTypes.UUID,
					allowNull: false,
				},
				count: {
					type: DataTypes.INTEGER,
					allowNull: false,
				},
			},
			{ sequelize, modelName: "buildplateModel" }
		);
	}
}
