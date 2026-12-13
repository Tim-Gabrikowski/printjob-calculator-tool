import * as z from 'zod';

/** Primary/foreign key of all UUID-keyed tables (Sequelize UUIDV4). */
export const UuidSchema = z.uuid();

/** Spools use an auto-increment integer key. */
export const SpoolIdSchema = z.int();

/**
 * Sequelize's automatic timestamps. Coerced so the same schema accepts
 * Date objects (server, from the ORM) and ISO strings (frontend, from JSON).
 */
export const TimestampsSchema = z.object({
	createdAt: z.coerce.date(),
	updatedAt: z.coerce.date(),
});

/** Keys that the database assigns; omitted from create/update payloads. */
export const generatedKeys = {
	id: true,
	createdAt: true,
	updatedAt: true,
} as const;
