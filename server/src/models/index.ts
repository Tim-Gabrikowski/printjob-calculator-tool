import sequelize from "@db";
import { Job } from "./job";
import { Buildplate } from "./buildplate";
import { Material } from "./material";
import { BuildplateMaterial } from "./buildplateMaterial";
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
BuildplateMaterial.initModel(sequelize);
Spool.initModel(sequelize);

// Define associations
Job.hasMany(Buildplate, { foreignKey: 'jobId', as: 'buildplates' });
Buildplate.belongsTo(Job, { foreignKey: 'jobId', as: 'job' });

Buildplate.belongsToMany(Material, {
	through: BuildplateMaterial,
	foreignKey: 'buildplateId',
	otherKey: 'materialId',
	as: 'materials',
});
Material.belongsToMany(Buildplate, {
	through: BuildplateMaterial,
	foreignKey: 'materialId',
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
	BuildplateMaterial,
	Spool,
	Vendor,
	FilamentType,
	FilamentColor,
};
