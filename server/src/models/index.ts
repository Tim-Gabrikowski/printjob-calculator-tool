import sequelize from "@db";
import { Job } from "./job";
import { Buildplate } from "./buildplate";
import { Material } from "./material";
import { BuildplateMaterial } from "./buildplateMaterial";
import { Spool } from './spool';

// Initialize models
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

Spool.belongsTo(Material, { foreignKey: 'materialId', as: 'material' });
Material.hasMany(Spool, { foreignKey: 'materialId', as: 'spools' });

// Export initialized models and sequelize instance
export { sequelize, Job, Buildplate, Material, BuildplateMaterial, Spool };
