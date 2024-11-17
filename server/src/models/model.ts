import { Model, DataTypes } from "sequelize";
import type { Sequelize } from "sequelize";

export class PrintModel extends Model {
	public id!: string;
	public name!: string;
	public fileId!: string;

	static initModel(sequelize: Sequelize) {
		PrintModel.init(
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
				fileId: {
					type: DataTypes.UUID,
					allowNull: false,
				},
			},
			{ sequelize, modelName: "printModel" }
		);
	}
}
