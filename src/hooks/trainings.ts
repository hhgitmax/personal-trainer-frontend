import { useMutation, useSuspenseQuery } from "@tanstack/react-query";
import { addTraining, deleteTraining, getTrainings } from "@/lib/api";
import { invalidate, keys } from "./keys";

export function useTrainings() {
	return useSuspenseQuery({ queryKey: keys.trainings, queryFn: getTrainings });
}

export function useAddTraining() {
	return useMutation({
		mutationFn: addTraining,
		onSuccess: invalidate(keys.trainings),
	});
}

export function useDeleteTraining() {
	return useMutation({
		mutationFn: deleteTraining,
		onSuccess: invalidate(keys.trainings),
	});
}
