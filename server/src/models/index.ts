import sequelize from "@db";
import { Job } from "./job";
import { Buildplate } from "./buildplate";
import { Material } from "./material";
import { BuildplateColor } from './buildplateColor';
import { Spool } from './spool';
import { Vendor } from './vendor';
import { FilamentType } from './filamentType';
import { FilamentColor } from './filamentColor';

// Initialize models
Vendor.initModel(sequelize);
FilamentType.initModel(sequelize);
FilamentColor.initModel(sequelize);
Job.initModel(sequelize);
Buildplate.initModel(sequelize);
Material.initModel(sequelize);
BuildplateColor.initModel(sequelize);
Spool.initModel(sequelize);

// Define associations
Job.hasMany(Buildplate, { foreignKey: 'jobId', as: 'buildplates' });
Buildplate.belongsTo(Job, { foreignKey: 'jobId', as: 'job' });

Buildplate.belongsToMany(FilamentColor, {
	through: BuildplateColor,
	foreignKey: 'buildplateId',
	otherKey: 'colorId',
	as: 'colors',
});
FilamentColor.belongsToMany(Buildplate, {
	through: BuildplateColor,
	foreignKey: 'colorId',
	otherKey: 'buildplateId',
	as: 'buildplates',
});

// catalog rows are referenced by id, so they are never deleted
Vendor.hasMany(FilamentType, {
	foreignKey: 'vendorId',
	as: 'types',
	onDelete: 'RESTRICT',
});
FilamentType.belongsTo(Vendor, { foreignKey: 'vendorId', as: 'vendor' });
FilamentType.hasMany(FilamentColor, {
	foreignKey: 'typeId',
	as: 'colors',
	onDelete: 'RESTRICT',
});
FilamentColor.belongsTo(FilamentType, { foreignKey: 'typeId', as: 'type' });
FilamentColor.hasMany(Spool, {
	foreignKey: 'colorId',
	as: 'spools',
	onDelete: 'RESTRICT',
});
Spool.belongsTo(FilamentColor, { foreignKey: 'colorId', as: 'color' });

// Export initialized models and sequelize instance
export {
	sequelize,
	Job,
	Buildplate,
	Material,
	BuildplateColor,
	Spool,
	Vendor,
	FilamentType,
	FilamentColor,
};
