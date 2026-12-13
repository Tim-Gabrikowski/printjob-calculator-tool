import type { Material as MaterialAttributes } from '@printjob/shared';
import { DataTypes, Model, type Optional, type Sequelize } from 'sequelize';
import type { BuildplateMaterial } from './buildplateMaterial';
import type { Spool } from './spool';

type MaterialCreationAttributes = Optional<
	MaterialAttributes,
	'id' | 'vendor' | 'type' | 'colorName' | 'colorHex' | 'createdAt' | 'updatedAt'
>;

export class Material
	extends Model<MaterialAttributes, MaterialCreationAttributes>
	implements MaterialAttributes
{
	declare id: string;
	declare vendor: string;
	declare type: string;
	declare colorName: string;
	declare colorHex: string;
	declare centsPerKilo: number;
	declare createdAt: Date;
	declare updatedAt: Date;

	// associations, present when included
	declare spools?: Spool[];
	/** join row, present when included through a buildplate */
	declare buildplateMaterial?: BuildplateMaterial;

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
					defaultValue: 'generic',
				},
				type: {
					type: DataTypes.STRING,
					allowNull: false,
					defaultValue: 'PLA',
				},
				colorName: {
					type: DataTypes.STRING,
					allowNull: false,
					defaultValue: 'BLACK',
				},
				colorHex: {
					type: DataTypes.STRING,
					allowNull: false,
					defaultValue: '000000',
				},
				centsPerKilo: {
					type: DataTypes.INTEGER,
					allowNull: false,
				},
				createdAt: { type: DataTypes.DATE, allowNull: false },
				updatedAt: { type: DataTypes.DATE, allowNull: false },
			},
			{ sequelize, modelName: 'material' }
		);
	}
}
