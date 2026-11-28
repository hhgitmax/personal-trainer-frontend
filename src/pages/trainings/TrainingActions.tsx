import { ActionIcon, Text, Tooltip } from "@mantine/core";
import { modals } from "@mantine/modals";
import { IconTrash } from "@tabler/icons-react";
import type { ICellRendererParams } from "ag-grid-community";
import { useDeleteTraining } from "@/hooks/trainings";
import type { TrainingWithCustomer } from "@/lib/schemas/training";

/** Delete button in each training row. */
export function TrainingActions({
	data,
}: ICellRendererParams<TrainingWithCustomer>) {
	const remove = useDeleteTraining();
	if (!data) return null;
	const training = data;

	function confirmDelete() {
		modals.openConfirmModal({
			title: "Delete training?",
			children: <Text size="sm">{training.activity} will be deleted.</Text>,
			labels: { confirm: "Delete", cancel: "Cancel" },
			confirmProps: { color: "red" },
			onConfirm: () => remove.mutate(training.id),
		});
	}

	return (
		<Tooltip label="Delete training">
			<ActionIcon variant="subtle" color="red" onClick={confirmDelete}>
				<IconTrash size={16} />
			</ActionIcon>
		</Tooltip>
	);
}
