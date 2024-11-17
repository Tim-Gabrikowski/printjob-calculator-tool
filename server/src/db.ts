import { Sequelize } from "sequelize";

import dotenv from "dotenv";
dotenv.config();

const sequelize = new Sequelize(
	process.env.DATABASE_NAME || "",
	process.env.DATABASE_USERNAME || "",
	process.env.DATABASE_PASSWORD || "",
	{
		port: Number(process.env.DATABASE_PORT || 3306),
		host: process.env.DATABASE_HOST || "localhost",
		logging: console.log,
		dialect: "mysql",
		pool: {
			max: 5,
			min: 0,
			acquire: 30000,
			idle: 10000,
		},
	}
);

export default sequelize;
