import {
	JobStates,
	type Job as JobRow,
	type JobCostCalculation,
} from '@printjob/shared';
import { DataTypes, Model, type Optional, type Sequelize } from 'sequelize';
import type { Buildplate } from './buildplate';
import { calculateJobPrice } from '@/services/priceCalculator';

type JobAttributes = JobRow & {
	/** VIRTUAL: computed by calculateCost(), not stored */
	costCalculation?: JobCostCalculation;
};

type JobCreationAttributes = Optional<
	JobAttributes,
	'id' | 'fileId' | 'estimatedCost' | 'createdAt' | 'updatedAt'
>;

export class Job
	extends Model<JobAttributes, JobCreationAttributes>
	implements JobAttributes
{
	declare id: string;
	declare name: string;
	declare recipient: string;
	declare status: JobStates;
	declare fileId: string | null;
	declare estimatedCost: number;
	declare createdAt: Date;
	declare updatedAt: Date;
	declare costCalculation?: JobCostCalculation;

	// association, present when included
	declare buildplates?: Buildplate[];

	public async calculateCost(): Promise<JobCostCalculation> {
		let cost = await calculateJobPrice(this);
		this.costCalculation = cost;
		// the column (and contract) hold whole cents; material cost can be fractional
		this.estimatedCost = Math.round(cost.totalJobCost);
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
				createdAt: { type: DataTypes.DATE, allowNull: false },
				updatedAt: { type: DataTypes.DATE, allowNull: false },
				costCalculation: {
					type: DataTypes.VIRTUAL,
				},
			},
			{ sequelize, modelName: 'job' }
		);
	}
}
