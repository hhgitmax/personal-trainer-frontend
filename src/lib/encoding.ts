import type { StandardSchemaV1 } from "@better-fetch/fetch";
import type * as z from "zod";

/**
 * Wraps a Zod schema as a Standard Schema that runs in the encode direction:
 * app values in, wire values out. better-fetch sends whatever `validate`
 * returns, so using this as a route's `input` encodes the request body.
 */
export function encoding<S extends z.ZodType>(
	schema: S,
): StandardSchemaV1<z.output<S>, z.input<S>> {
	return {
		"~standard": {
			version: 1,
			vendor: "zod-encode",
			validate(value) {
				// `validate` takes `unknown` by spec; `safeEncode` checks it at runtime.
				const result = schema.safeEncode(value as z.output<S>);
				return result.success
					? { value: result.data }
					: { issues: result.error.issues };
			},
		},
	};
}
