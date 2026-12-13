import express, { Express, Request, Response } from 'express';

const app: Express = express();
const PORT = process.env.PORT || '3000';

import cors from 'cors';

app.use(express.json());
app.use(cors());

import { sequelize } from '@models';

import routes from '@routes';
import { importCatalog } from './services/catalogImporter';
import { errorHandler, notFoundHandler } from './http/errorHandler';
app.use('/', routes);
app.use(notFoundHandler);
app.use(errorHandler);

const main = async () => {
	await sequelize.sync({ alter: true });
	await importCatalog();
	app.listen(Number(PORT), () => {
		console.log(`[server]: Server is running! http://localhost:${PORT}`);
	});
};
main();
