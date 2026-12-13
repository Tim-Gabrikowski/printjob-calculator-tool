import type { FilamentType as FilamentTypeAttributes } from '@printjob/shared';
import { DataTypes, Model, type Optional, type Sequelize } from 'sequelize';
import type { FilamentColor } from './filamentColor';
import type { Vendor } from './vendor';

type FilamentTypeCreationAttributes = Optional<
	FilamentTypeAttributes,
	'id' | 'discontinued' | 'createdAt' | 'updatedAt'
>;

export class FilamentType
	extends Model<FilamentTypeAttributes, FilamentTypeCreationAttributes>
	implements FilamentTypeAttributes
{
	declare id: string;
	declare vendorId: string;
	declare key: string;
	declare name: string;
	declare spoolPriceCents: number;
	declare spoolBulkPriceCents: number | null;
	declare refillPriceCents: number | null;
	declare refillBulkPriceCents: number | null;
	declare netWeight: number;
	declare spoolWeight: number;
	declare refillWeight: number;
	declare discontinued: boolean;
	declare createdAt: Date;
	declare updatedAt: Date;

	// associations, present when included
	declare vendor?: Vendor;
	declare colors?: FilamentColor[];

	static initModel(sequelize: Sequelize) {
		FilamentType.init(
			{
				id: {
					type: DataTypes.UUID,
					defaultValue: DataTypes.UUIDV4,
					primaryKey: true,
				},
				// FK of FilamentType.belongsTo(Vendor), declared here for typing
				vendorId: { type: DataTypes.UUID, allowNull: false },
				key: { type: DataTypes.STRING, allowNull: false },
				name: { type: DataTypes.STRING, allowNull: false },
				spoolPriceCents: { type: DataTypes.INTEGER, allowNull: false },
				spoolBulkPriceCents: { type: DataTypes.INTEGER, allowNull: true },
				refillPriceCents: { type: DataTypes.INTEGER, allowNull: true },
				refillBulkPriceCents: { type: DataTypes.INTEGER, allowNull: true },
				netWeight: { type: DataTypes.INTEGER, allowNull: false },
				spoolWeight: { type: DataTypes.INTEGER, allowNull: false },
				refillWeight: { type: DataTypes.INTEGER, allowNull: false },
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
				modelName: 'filamentType',
				indexes: [
					{
						name: 'filamentTypes_vendor_key',
						unique: true,
						fields: ['vendorId', 'key'],
					},
				],
			}
		);
	}
}
