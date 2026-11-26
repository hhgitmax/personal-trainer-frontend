/**
 * Training types + (de-)serializing.
 * `decode` runs on API responses, `encode` on request bodies.
 */

import { Temporal } from "temporal-polyfill";
import * as z from "zod";
import { Customer, customerUrl, Id } from "./customer";

/** ISO 8601 string with offset <-> Temporal.Instant. */
const instant = z.codec(
	z.iso.datetime({ offset: true }),
	z.instanceof(Temporal.Instant),
	{
		decode: (s) => Temporal.Instant.from(s),
		encode: (i) => i.toString(),
	},
);

/** Integer minutes <-> Temporal.Duration. */
const minutes = z.codec(
	z.number().int().positive(),
	z.instanceof(Temporal.Duration),
	{
		decode: (m) => Temporal.Duration.from({ minutes: m }),
		encode: (d) => d.total("minutes"),
	},
);

/** Base training type. */
export const Training = z.object({
	date: instant,
	duration: minutes,
	activity: z.string().min(1),
});
export type Training = z.infer<typeof Training>;

/** POST /trainings body. `customer` is the customer id; sent as its URL. */
export const NewTraining = z.object({
	...Training.shape,
	customer: customerUrl,
});
export type NewTraining = z.infer<typeof NewTraining>;

/** Item from GET /gettrainings. The embedded customer has an id and no links. */
export const TrainingWithCustomer = z.object({
	...Training.shape,
	...Id.shape,
	// Training id 39 ("jogging") has customer: null
	customer: z.object({ ...Customer.shape, ...Id.shape }).nullable(),
});
export type TrainingWithCustomer = z.infer<typeof TrainingWithCustomer>;
