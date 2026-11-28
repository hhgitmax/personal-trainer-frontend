/**
 * Customer types + (de-)serializing.
 * `decode` runs on API responses, `encode` on request bodies.
 */

import * as z from "zod";

const positiveInt = z.int().positive();
export const Id = z.object({ id: positiveInt });
export type Id = z.infer<typeof Id>;

// The API (Spring HAL) names customers by URL. This codec converts at the
// boundary so the rest of the app only sees numeric ids.

const CUSTOMERS_URL = `${import.meta.env.VITE_API_URL}/customers/`;

/** Customer self URL <-> customer id. */
export const customerUrl = z.codec(z.url(), positiveInt, {
	decode: (href) => Number(href.slice(href.lastIndexOf("/") + 1)),
	encode: (id) => `${CUSTOMERS_URL}${id}`,
});

/**
 * Text the user must fill in. The message covers every kind of empty:
 * missing (form), null (grid) and "". `.describe()` gives the form label.
 * No `.default()`: Zod skips the checks when a default fills in a missing value.
 */
function required(label: string) {
	const message = `${label} is required`;
	return z.string(message).min(1, message).describe(label);
}

/** Base customer type. Also the form state and the POST/PUT body. */
export const Customer = z.object({
	firstname: required("First name"),
	lastname: required("Last name"),
	email: z.email("Invalid email address").describe("Email"),
	phone: required("Phone"),
	streetaddress: required("Address"),
	postcode: required("Postcode"),
	city: required("City"),
});
export type Customer = z.infer<typeof Customer>;

/** "First Last", for display. */
export function fullName(customer: Customer): string {
	return `${customer.firstname} ${customer.lastname}`;
}

/** Customer with its id. What the app works with. */
export const CustomerWithId = z.object({
	...Customer.shape,
	...Id.shape,
});
export type CustomerWithId = z.infer<typeof CustomerWithId>;

/** Parse API response for a single customer, converting the self link to an id. */
const HalCustomer = z.object({
	...Customer.shape,
	_links: z.object({ self: z.object({ href: customerUrl }) }),
});

/** GET /customers response decoded to a plain array. */
export const CustomersResponse = z
	.object({ _embedded: z.object({ customers: z.array(HalCustomer) }) })
	.transform(({ _embedded }) =>
		_embedded.customers.map(({ _links, ...customer }) => ({
			...customer,
			id: _links.self.href,
		})),
	);
