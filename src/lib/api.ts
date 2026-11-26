import { createFetch, createSchema } from "@better-fetch/fetch";
import * as z from "zod";
import { encoding } from "./encoding";
import {
	Customer,
	CustomersResponse,
	type CustomerWithId,
	Id,
} from "./schemas/customer";
import { NewTraining, TrainingWithCustomer } from "./schemas/training";

const API = import.meta.env.VITE_API_URL;

// `output` schemas decode responses. `input` validates bodies; `encoding()`
// is only needed where the body has codecs (Temporal fields, customer URL).
const schema = createSchema(
	{
		"/customers": { output: CustomersResponse },
		"@post/customers": { input: Customer },
		"@put/customers/:id": { input: Customer, params: Id },
		"@delete/customers/:id": { params: Id },
		"/gettrainings": { output: z.array(TrainingWithCustomer) },
		// the NewTraining uses custom encoding from zod, which is not supported by the default JSON.stringify
		"@post/trainings": { input: encoding(NewTraining) },
		"@delete/trainings/:id": { params: Id },
	},
	{ strict: true },
);

const $fetch = createFetch({ baseURL: API, schema, throw: true });

export async function getCustomers(): Promise<CustomerWithId[]> {
	return await $fetch("/customers");
}

export async function addCustomer(customer: Customer) {
	await $fetch("@post/customers", { body: customer });
}

export async function updateCustomer(id: number, customer: Customer) {
	await $fetch("@put/customers/:id", { params: { id }, body: customer });
}

/** Also deletes their trainings. */
export async function deleteCustomer(id: number) {
	await $fetch("@delete/customers/:id", { params: { id } });
}

export async function getTrainings(): Promise<TrainingWithCustomer[]> {
	return await $fetch("/gettrainings");
}

export async function addTraining(training: NewTraining) {
	await $fetch("@post/trainings", { body: training });
}

export async function deleteTraining(id: number) {
	await $fetch("@delete/trainings/:id", { params: { id } });
}

/** Restores the demo data. Lives at the server root, outside `/api`. */
export async function resetData() {
	const response = await fetch(new URL("/reset", API), { method: "POST" });
	if (!response.ok) throw new Error(`Reset failed: ${response.status}`);
}
