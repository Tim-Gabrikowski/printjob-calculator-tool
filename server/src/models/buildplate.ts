import { Model, DataTypes } from "sequelize";
import type { Sequelize } from "sequelize";

export class Buildplate extends Model {
	public id!: string;
	public description!: string | null;
	public extraInformation!: string | null;
	public printTime!: number;
	public totalMaterial!: number;

	static initModel(sequelize: Sequelize) {
		Buildplate.init(
			{
				id: {
					type: DataTypes.UUID,
					defaultValue: DataTypes.UUIDV4,
					primaryKey: true,
				},
				description: {
					type: DataTypes.STRING,
					allowNull: true,
				},
				extraInformation: {
					type: DataTypes.STRING,
					allowNull: true,
				},
				printTime: {
					type: DataTypes.FLOAT,
					allowNull: false,
				},
				totalMaterial: {
					type: DataTypes.FLOAT,
					allowNull: false,
				},
			},
			{ sequelize, modelName: "buildplate" }
		);
	}
}
