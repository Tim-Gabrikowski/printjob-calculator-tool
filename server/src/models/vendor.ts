import type { Vendor as VendorAttributes } from '@printjob/shared';
import { DataTypes, Model, type Optional, type Sequelize } from 'sequelize';
import type { FilamentType } from './filamentType';

type VendorCreationAttributes = Optional<
	VendorAttributes,
	'id' | 'discontinued' | 'createdAt' | 'updatedAt'
>;

export class Vendor
	extends Model<VendorAttributes, VendorCreationAttributes>
	implements VendorAttributes
{
	declare id: string;
	declare key: string;
	declare name: string;
	declare discontinued: boolean;
	declare createdAt: Date;
	declare updatedAt: Date;

	// association, present when included
	declare types?: FilamentType[];

	static initModel(sequelize: Sequelize) {
		Vendor.init(
			{
				id: {
					type: DataTypes.UUID,
					defaultValue: DataTypes.UUIDV4,
					primaryKey: true,
				},
				key: { type: DataTypes.STRING, allowNull: false },
				name: { type: DataTypes.STRING, allowNull: false },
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
				modelName: 'vendor',
				// named, so that sync({ alter }) does not add it again and again
				indexes: [{ name: 'vendors_key', unique: true, fields: ['key'] }],
			}
		);
	}
}
