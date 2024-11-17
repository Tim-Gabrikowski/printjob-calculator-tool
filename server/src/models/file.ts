import { Model, DataTypes } from "sequelize";
import type { Sequelize } from "sequelize";

export class File extends Model {
	public id!: string;
	public name!: string;
	public path!: string;

	static initModel(sequelize: Sequelize) {
		File.init(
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
				path: {
					type: DataTypes.STRING,
					allowNull: false,
				},
			},
			{ sequelize, modelName: "file" }
		);
	}
}
