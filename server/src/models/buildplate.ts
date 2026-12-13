import type {
	Buildplate as BuildplateRow,
	PlateCostCalculation,
} from '@printjob/shared';
import { DataTypes, Model, type Optional, type Sequelize } from 'sequelize';
import type { Job } from './job';
import type { Material } from './material';
import { calculateBuildplatePrice } from '@/services/priceCalculator';

type BuildplateAttributes = BuildplateRow & {
	/** VIRTUAL: computed by calculateCost(), not stored */
	costCalculation?: PlateCostCalculation;
};

type BuildplateCreationAttributes = Optional<
	BuildplateAttributes,
	| 'id'
	| 'jobId'
	| 'name'
	| 'description'
	| 'count'
	| 'printed'
	| 'createdAt'
	| 'updatedAt'
>;

export class Buildplate
	extends Model<BuildplateAttributes, BuildplateCreationAttributes>
	implements BuildplateAttributes
{
	declare id: string;
	declare jobId: string | null;
	declare name: string | null;
	declare description: string | null;
	declare count: number;
	declare printed: number;
	declare printTime: number;
	declare createdAt: Date;
	declare updatedAt: Date;
	declare costCalculation?: PlateCostCalculation;

	// associations, present when included
	declare materials?: Material[];
	declare job?: Job | null;

	public async calculateCost(): Promise<PlateCostCalculation> {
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
				// FK of Buildplate.belongsTo(Job), declared here for typing
				jobId: {
					type: DataTypes.UUID,
					allowNull: true,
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
				createdAt: { type: DataTypes.DATE, allowNull: false },
				updatedAt: { type: DataTypes.DATE, allowNull: false },
				costCalculation: {
					type: DataTypes.VIRTUAL,
				},
			},
			{ sequelize, modelName: 'buildplate' }
		);
	}
}
