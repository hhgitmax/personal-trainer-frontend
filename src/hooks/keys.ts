import type { MutationFunctionContext, QueryKey } from "@tanstack/react-query";

/** Query cache keys. */
export const keys = {
	customers: ["customers"],
	trainings: ["trainings"],
};

/** Returns an `onSuccess` callback that marks the given queries stale, so they refetch. */
export function invalidate(...queryKeys: QueryKey[]) {
	return function onSuccess(
		_data: unknown,
		_variables: unknown,
		_onMutateResult: unknown,
		{ client }: MutationFunctionContext,
	) {
		return Promise.all(
			queryKeys.map((queryKey) => client.invalidateQueries({ queryKey })),
		);
	};
}
