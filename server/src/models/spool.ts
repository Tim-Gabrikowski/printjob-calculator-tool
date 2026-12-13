import {
	SpoolForms,
	type Spool as SpoolAttributes,
} from '@printjob/shared';
import { DataTypes, Model, type Optional, type Sequelize } from 'sequelize';
import type { FilamentColor } from './filamentColor';

type SpoolCreationAttributes = Optional<
	SpoolAttributes,
	'id' | 'opened' | 'priceCents' | 'location' | 'createdAt' | 'updatedAt'
>;

export class Spool
	extends Model<SpoolAttributes, SpoolCreationAttributes>
	implements SpoolAttributes
{
	declare id: number;
	declare colorId: string;
	declare form: SpoolForms;
	declare opened: boolean;
	declare emptyWeight: number;
	declare fullWeight: number;
	declare currentWeight: number;
	declare priceCents: number | null;
	declare location: string | null;
	declare createdAt: Date;
	declare updatedAt: Date;

	// association, present when included
	declare color?: FilamentColor;

	static initModel(sequelize: Sequelize) {
		Spool.init(
			{
				id: {
					type: DataTypes.INTEGER,
					autoIncrement: true,
					allowNull: false,
					primaryKey: true,
				},
				// FK of Spool.belongsTo(FilamentColor), declared here for typing
				colorId: { type: DataTypes.UUID, allowNull: false },
				form: {
					type: DataTypes.ENUM(...Object.values(SpoolForms)),
					allowNull: false,
					defaultValue: SpoolForms.SPOOL,
				},
				opened: {
					type: DataTypes.BOOLEAN,
					allowNull: false,
					defaultValue: false,
				},
				emptyWeight: { type: DataTypes.INTEGER, allowNull: false },
				fullWeight: { type: DataTypes.INTEGER, allowNull: false },
				currentWeight: { type: DataTypes.INTEGER, allowNull: false },
				priceCents: { type: DataTypes.INTEGER, allowNull: true },
				location: { type: DataTypes.STRING, allowNull: true },
				createdAt: { type: DataTypes.DATE, allowNull: false },
				updatedAt: { type: DataTypes.DATE, allowNull: false },
			},
			{ sequelize, modelName: 'spool', initialAutoIncrement: '1111' }
		);
	}
}
