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
