import type { FilamentColor as FilamentColorAttributes } from '@printjob/shared';
import { DataTypes, Model, type Optional, type Sequelize } from 'sequelize';
import type { BuildplateColor } from './buildplateColor';
import type { FilamentType } from './filamentType';
import type { Spool } from './spool';

type FilamentColorCreationAttributes = Optional<
	FilamentColorAttributes,
	'id' | 'discontinued' | 'createdAt' | 'updatedAt'
>;

export class FilamentColor
	extends Model<FilamentColorAttributes, FilamentColorCreationAttributes>
	implements FilamentColorAttributes
{
	declare id: string;
	declare typeId: string;
	declare key: string;
	declare name: string;
	declare hex: string;
	declare discontinued: boolean;
	declare createdAt: Date;
	declare updatedAt: Date;

	// associations, present when included
	declare type?: FilamentType;
	declare spools?: Spool[];
	/** join row, present when included through a buildplate */
	declare buildplateColor?: BuildplateColor;

	static initModel(sequelize: Sequelize) {
		FilamentColor.init(
			{
				id: {
					type: DataTypes.UUID,
					defaultValue: DataTypes.UUIDV4,
					primaryKey: true,
				},
				// FK of FilamentColor.belongsTo(FilamentType), declared for typing
				typeId: { type: DataTypes.UUID, allowNull: false },
				key: { type: DataTypes.STRING, allowNull: false },
				name: { type: DataTypes.STRING, allowNull: false },
				hex: { type: DataTypes.STRING, allowNull: false },
				discontinued: {
					type: DataTypes.BOOLEAN,
					allowNull: false,
					defaultValue: false,
				},
				createdAt: { type: DataTypes.DATE, allowNull: false },
				updatedAt: { type: DataTypes.DATE, allowNull: false },
			},
			{
				sequelize,
				modelName: 'filamentColor',
				indexes: [
					{
						name: 'filamentColors_type_key',
						unique: true,
						fields: ['typeId', 'key'],
					},
				],
			}
		);
	}
}
