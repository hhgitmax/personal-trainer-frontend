import { Temporal } from "temporal-polyfill";
import { expect, test } from "vitest";
import { encoding } from "../encoding";
import { NewTraining, TrainingWithCustomer } from "./training";

const API = import.meta.env.VITE_API_URL;

test("TrainingWithCustomer decodes a /gettrainings item", () => {
	// Real payload from the live API (2026-11-26).
	const json = JSON.stringify({
		id: 88,
		date: "2026-11-26T18:41:45.453+00:00",
		duration: 60,
		activity: "Spinning",
		customer: {
			id: 114,
			firstname: "John",
			lastname: "Johnson",
			streetaddress: "5th Street",
			postcode: "23110",
			city: "Flintsone",
			email: "john@mail.com",
			phone: "232-2345540",
		},
	});

	const training = TrainingWithCustomer.decode(JSON.parse(json));
	expect(
		training.date.equals(Temporal.Instant.from("2026-11-26T18:41:45.453Z")),
	).toBe(true);
	expect(training.duration.total("minutes")).toBe(60);
	expect(training.customer?.id).toBe(114);
});

test("NewTraining roundtrip: app -> request JSON -> app", () => {
	const app: NewTraining = {
		date: Temporal.Instant.from("2026-11-26T18:41:45.453Z"),
		duration: Temporal.Duration.from({ minutes: 60 }),
		activity: "Spinning",
		customer: 114,
	};

	// Serialize the way better-fetch does: adapter, then JSON.stringify.
	const result = encoding(NewTraining)["~standard"].validate(app);
	if (result instanceof Promise || result.issues)
		throw new Error("encode failed");
	const body = JSON.stringify(result.value);

	expect(JSON.parse(body)).toEqual({
		date: "2026-11-26T18:41:45.453Z",
		duration: 60,
		activity: "Spinning",
		customer: `${API}/customers/114`,
	});

	const back = NewTraining.decode(JSON.parse(body));
	expect(back.date.equals(app.date)).toBe(true);
	expect(Temporal.Duration.compare(back.duration, app.duration)).toBe(0);
	expect(back.activity).toBe(app.activity);
	expect(back.customer).toBe(app.customer);
});
