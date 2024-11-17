import { Model, DataTypes } from "sequelize";
import type { Sequelize } from "sequelize";

export class BuildplateMaterial extends Model {
	public buildplateId!: string;
	public materialId!: string;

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
			},
			{ sequelize, modelName: "buildplateMaterial" }
		);
	}
}
