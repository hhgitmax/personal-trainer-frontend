import type { Temporal } from "temporal-polyfill";

// String format
type Link = {
	href: string;
};

type SelfLink = {
	self: Link;
};

type Links = {
	_links: SelfLink;
};

type Id = {
	id: number;
};

/** Base customer type. */
export type Customer = {
	firstname: string;
	lastname: string;
	email: string;
	phone: string;
	streetaddress: string;
	postcode: string;
	city: string;
};

/** Customer sent by the API. */
export type CustomerLinked = Customer & Links;

/** Base training type. */
export type Training = {
	date: Temporal.Instant;
	duration: Temporal.Duration;
	activity: string;
};

/** Request for a new training session and link it to a customer. */
export type NewTraining = Training & {
	customer: string;
};

/** Item from GET /gettrainings. */
export type TrainingWithCustomer = Training &
	Id & {
		customer: Customer & Id;
	};
