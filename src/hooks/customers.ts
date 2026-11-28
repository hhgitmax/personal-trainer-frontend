import { useMutation, useSuspenseQuery } from "@tanstack/react-query";
import {
	addCustomer,
	deleteCustomer,
	getCustomers,
	updateCustomer,
} from "@/lib/api";
import type { Customer } from "@/lib/schemas/customer";
import { invalidate, keys } from "./keys";

export function useCustomers() {
	return useSuspenseQuery({ queryKey: keys.customers, queryFn: getCustomers });
}

export function useAddCustomer() {
	return useMutation({
		mutationFn: addCustomer,
		onSuccess: invalidate(keys.customers),
	});
}

export function useUpdateCustomer() {
	return useMutation({
		mutationFn: ({ id, customer }: { id: number; customer: Customer }) =>
			updateCustomer(id, customer),
		onSuccess: invalidate(keys.customers),
	});
}

/** The server also deletes the customer's trainings, so both lists go stale. */
export function useDeleteCustomer() {
	return useMutation({
		mutationFn: deleteCustomer,
		onSuccess: invalidate(keys.customers, keys.trainings),
	});
}
