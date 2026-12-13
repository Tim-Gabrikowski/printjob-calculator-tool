import type { Request, Response, Router } from 'express';
import { Model } from 'sequelize';
import type {
	BodyOutput,
	Contract,
	ParamsOutput,
	QueryOutput,
	RequestPart,
	ResponseInput,
	z,
} from '@printjob/shared';
import { RequestValidationError, ResponseValidationError } from './errors';

export interface RouteInput<C extends Contract> {
	params: ParamsOutput<C>;
	query: QueryOutput<C>;
	body: BodyOutput<C>;
	req: Request;
	res: Response;
}

/**
 * Handlers return plain data matching the response schema, or Sequelize
 * instances, which are serialized via toJSON() and then checked against it.
 */
export type RouteResult<C extends Contract> = C['response'] extends z.ZodType
	? ResponseInput<C> | Model | Model[]
	: void;

export type RouteHandler<C extends Contract> = (
	input: RouteInput<C>
) => Promise<RouteResult<C>>;

function parsePart(
	schema: z.ZodType | undefined,
	value: unknown,
	part: RequestPart
): unknown {
	if (!schema) return undefined;
	const result = schema.safeParse(value);
	if (!result.success) throw new RequestValidationError(part, result.error);
	return result.data;
}

function toPlain(value: unknown): unknown {
	if (Array.isArray(value)) return value.map(toPlain);
	if (value instanceof Model) return value.toJSON();
	return value;
}

/**
 * Registers a handler for a contract. Request params/query/body are parsed
 * with the contract's schemas (400 on mismatch) and the handler's result is
 * serialized through the response schema, which also strips fields that
 * are not part of the contract. Errors propagate to the error middleware
 * (Express 5 forwards rejected promises).
 */
export function route<const C extends Contract>(
	router: Router,
	contract: C,
	handler: RouteHandler<C>
): void {
	const method = contract.method.toLowerCase() as Lowercase<C['method']>;

	router[method](contract.path, async (req, res) => {
		const input = {
			params: parsePart(contract.params, req.params, 'params'),
			query: parsePart(contract.query, req.query, 'query'),
			body: parsePart(contract.body, req.body ?? {}, 'body'),
			req,
			res,
		} as RouteInput<C>;

		const result = await handler(input);

		if (contract.response === null) {
			res.status(204).end();
			return;
		}
		const parsed = contract.response.safeParse(toPlain(result));
		if (!parsed.success) {
			throw new ResponseValidationError(contract, parsed.error);
		}
		res.json(parsed.data);
	});
}
