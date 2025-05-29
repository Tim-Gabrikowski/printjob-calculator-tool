import { JobStates } from '@ctypes/enums';
import { IJob, IJobCostCalculation } from '@ctypes/interfaces';
import { Model, DataTypes } from 'sequelize';
import type { Sequelize } from 'sequelize';
import { Buildplate } from './buildplate';
import { calculateJobPrice } from '@/services/priceCalculator';

export class Job extends Model implements IJob {
	public id?: string;
	public name!: string;
	public recipient!: string;
	public status!: JobStates;
	public fileId?: string;
	public buildplates?: Buildplate[];
	public costCalculation?: IJobCostCalculation;
	public estimatedCost?: number;

	public async calculateCost(): Promise<IJobCostCalculation> {
		let cost = await calculateJobPrice(this);
		this.costCalculation = cost;
		this.estimatedCost = cost.totalJobCost;
		await this.save({ fields: ['costCalculation', 'estimatedCost'] });
		return cost;
	}

	static initModel(sequelize: Sequelize) {
		Job.init(
			{
				id: {
					type: DataTypes.UUID,
					defaultValue: DataTypes.UUIDV4,
					primaryKey: true,
				},
				name: {
					type: DataTypes.STRING,
					allowNull: false,
				},
				recipient: {
					type: DataTypes.STRING,
					allowNull: false,
				},
				status: {
					type: DataTypes.ENUM(...Object.values(JobStates)),
					allowNull: false,
				},
				fileId: {
					type: DataTypes.UUID,
					allowNull: true,
				},
				estimatedCost: {
					type: DataTypes.INTEGER,
					defaultValue: 0,
					allowNull: false,
				},
				costCalculation: {
					type: DataTypes.VIRTUAL,
				},
			},
			{ sequelize, modelName: 'job' }
		);
	}
}
