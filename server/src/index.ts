import express, { Express, Request, Response } from "express";
import dotenv from "dotenv";
dotenv.config();

const app: Express = express();
const port = process.env.PORT;

import { sequelize } from "@models";

import basic from "@routes/basic";

app.use("/basic", basic);

app.get("/", (req: Request, res: Response) => {
	res.send("Express + TypeScript Server");
});

const main = async () => {
	await sequelize.sync({ alter: true });
	app.listen(port, () => {
		console.log(`[server]: Server is running! http://localhost:${port}`);
	});
};
main();
