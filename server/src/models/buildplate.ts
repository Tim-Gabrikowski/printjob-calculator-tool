import { Model, DataTypes } from 'sequelize';
import type { Sequelize } from 'sequelize';
import { Material } from './material';
import { Job } from './job';
import { IBuildplate, IJob, IPlateCostCalculation } from '@ctypes/interfaces';
import { calculateBuildplatePrice } from '@/services/priceCalculator';

export class Buildplate extends Model implements IBuildplate {
	public id?: string;
	public name!: string;
	public description!: string | null;
	public count!: number;
	public printed!: number;
	public printTime!: number;
	public materials?: Material[];
	public job?: IJob;
	public costCalculation?: IPlateCostCalculation;

	public async calculateCost(): Promise<IPlateCostCalculation> {
		let cost = await calculateBuildplatePrice(this);
		this.costCalculation = cost;
		return cost;
	}

	static initModel(sequelize: Sequelize) {
		Buildplate.init(
			{
				id: {
					type: DataTypes.UUID,
					defaultValue: DataTypes.UUIDV4,
					primaryKey: true,
				},
				name: {
					type: DataTypes.STRING,
					allowNull: true,
				},
				description: {
					type: DataTypes.TEXT,
					allowNull: true,
				},
				count: {
					type: DataTypes.INTEGER,
					allowNull: false,
					defaultValue: 1,
				},
				printed: {
					type: DataTypes.INTEGER,
					allowNull: false,
					defaultValue: 0,
				},
				printTime: {
					type: DataTypes.INTEGER,
					allowNull: false,
				},
				costCalculation: {
					type: DataTypes.VIRTUAL,
				},
			},
			{ sequelize, modelName: 'buildplate' }
		);
	}
}
