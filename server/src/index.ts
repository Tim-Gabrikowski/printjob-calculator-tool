import express, { Express, Request, Response } from 'express';
import dotenv from 'dotenv';
dotenv.config();

const app: Express = express();
const port = process.env.PORT || '3000';

import cors from 'cors';

app.use(express.json());
app.use(cors());

import { sequelize } from '@models';

import routes from '@routes';
app.use('/', routes);

const main = async () => {
	await sequelize.sync({ alter: true });
	app.listen(Number(port), () => {
		console.log(`[server]: Server is running! http://localhost:${port}`);
	});
};
main();
