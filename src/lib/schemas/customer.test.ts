import { expect, test } from "vitest";
import { CustomersResponse } from "./customer";

const API = import.meta.env.VITE_API_URL;

test("CustomersResponse decodes the HAL list to customers with ids", () => {
	// Real payload from the live API (2026-11-26).
	const json = JSON.stringify({
		_embedded: {
			customers: [
				{
					firstname: "John",
					lastname: "Johnson",
					streetaddress: "5th Street",
					postcode: "23110",
					city: "Flintsone",
					email: "john@mail.com",
					phone: "232-2345540",
					_links: {
						self: { href: `${API}/customers/114` },
						customer: { href: `${API}/customers/114` },
						trainings: { href: `${API}/customers/114/trainings` },
					},
				},
			],
		},
	});

	expect(CustomersResponse.decode(JSON.parse(json))).toEqual([
		{
			firstname: "John",
			lastname: "Johnson",
			streetaddress: "5th Street",
			postcode: "23110",
			city: "Flintsone",
			email: "john@mail.com",
			phone: "232-2345540",
			id: 114,
		},
	]);
});
