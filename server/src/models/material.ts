import { Model, DataTypes } from "sequelize";
import type { Sequelize } from "sequelize";

export class Material extends Model {
	public id!: string;
	public vendor!: string;
	public type!: string;
	public colorName!: string;
	public colorHex!: string;
	public pricePerGram!: number;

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
					defaultValue: "generic",
				},
				type: {
					type: DataTypes.STRING,
					allowNull: false,
					defaultValue: "PLA",
				},
				colorName: {
					type: DataTypes.STRING,
					allowNull: false,
					defaultValue: "BLACK",
				},
				colorHex: {
					type: DataTypes.STRING,
					allowNull: false,
					defaultValue: "000000",
				},
				pricePerGram: {
					type: DataTypes.INTEGER,
					allowNull: false,
				},
			},
			{ sequelize, modelName: "material" }
		);
	}
}
