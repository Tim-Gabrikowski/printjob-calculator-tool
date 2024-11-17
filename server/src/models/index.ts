import sequelize from "@db";
import { Job } from "./job";
import { Buildplate } from "./buildplate";
import { PrintModel } from "./model";
import { Material } from "./material";
import { File } from "./file";
import { BuildplateModel } from "./buildplateModel";
import { BuildplateMaterial } from "./buildplateMaterial";

// Initialize models
Job.initModel(sequelize);
Buildplate.initModel(sequelize);
PrintModel.initModel(sequelize);
Material.initModel(sequelize);
File.initModel(sequelize);
BuildplateModel.initModel(sequelize);
BuildplateMaterial.initModel(sequelize);

// Define associations
Job.hasMany(Buildplate, { foreignKey: "jobId", as: "buildplates" });
Buildplate.belongsTo(Job, { foreignKey: "jobId", as: "job" });

Job.belongsTo(File, { foreignKey: "fileId", as: "printFile" });
File.hasMany(Job, { foreignKey: "fileId", as: "jobs" });

Buildplate.belongsToMany(PrintModel, {
	through: BuildplateModel,
	foreignKey: "buildplateId",
	otherKey: "modelId",
	as: "models",
});
PrintModel.belongsToMany(Buildplate, {
	through: BuildplateModel,
	foreignKey: "modelId",
	otherKey: "buildplateId",
	as: "buildplates",
});

Buildplate.belongsToMany(Material, {
	through: BuildplateMaterial,
	foreignKey: "buildplateId",
	otherKey: "materialId",
	as: "materials",
});
Material.belongsToMany(Buildplate, {
	through: BuildplateMaterial,
	foreignKey: "materialId",
	otherKey: "buildplateId",
	as: "buildplates",
});

// Export initialized models and sequelize instance
export {
	sequelize,
	Job,
	Buildplate,
	PrintModel,
	Material,
	File,
	BuildplateModel,
	BuildplateMaterial,
};
