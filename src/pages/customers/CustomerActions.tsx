import { fieldConfig, ZodProvider } from "@autoform/zod";
import { ActionIcon, Group, Text, Tooltip } from "@mantine/core";
import { modals } from "@mantine/modals";
import { IconPlus, IconTrash } from "@tabler/icons-react";
import type { ICellRendererParams } from "ag-grid-community";
import { Temporal } from "temporal-polyfill";
import * as z from "zod";
import { AutoForm } from "@/components/AutoForm";
import { useDeleteCustomer } from "@/hooks/customers";
import { useAddTraining } from "@/hooks/trainings";
import { fromPickerValue } from "@/lib/dates";
import { type CustomerWithId, fullName } from "@/lib/schemas/customer";

/** Buttons in each customer row. */
export function CustomerActions({ data }: ICellRendererParams<CustomerWithId>) {
	const remove = useDeleteCustomer();
	if (!data) return null;
	const customer = data;

	function openAddTraining() {
		modals.open({
			title: `Add training for ${fullName(customer)}`,
			children: <AddTrainingForm customerId={customer.id} />,
		});
	}

	function confirmDelete() {
		modals.openConfirmModal({
			title: "Delete customer?",
			children: (
				<Text size="sm">
					{fullName(customer)} and all their trainings will be deleted.
				</Text>
			),
			labels: { confirm: "Delete", cancel: "Cancel" },
			confirmProps: { color: "red" },
			onConfirm: () => remove.mutate(customer.id),
		});
	}

	return (
		<Group gap="xs" h="100%">
			<Tooltip label="Add training">
				<ActionIcon variant="subtle" onClick={openAddTraining}>
					<IconPlus size={16} />
				</ActionIcon>
			</Tooltip>
			<Tooltip label="Delete customer and associated trainings">
				<ActionIcon variant="subtle" color="red" onClick={confirmDelete}>
					<IconTrash size={16} />
				</ActionIcon>
			</Tooltip>
		</Group>
	);
}

/** Form fields. Differs from NewTraining: the picker gives a local-time string. */
const TrainingForm = z.object({
	date: z
		.string("Pick a date")
		.min(1, "Pick a date")
		.check(fieldConfig({ fieldType: "datetime" }))
		.describe("Date"),
	// Number inputs give strings.
	duration: z.coerce
		.number("Enter a duration")
		.int()
		.positive()
		.describe("Duration (min)"),
	activity: z
		.string("Enter an activity")
		.trim()
		.min(1, "Enter an activity")
		.describe("Activity"),
});

function AddTrainingForm({ customerId }: { customerId: number }) {
	const add = useAddTraining();

	function save(values: unknown) {
		const { date, duration, activity } = TrainingForm.parse(values);
		add.mutate(
			{
				date: fromPickerValue(date),
				duration: Temporal.Duration.from({ minutes: duration }),
				activity,
				customer: customerId,
			},
			{ onSuccess: () => modals.closeAll() },
		);
	}

	return (
		<AutoForm
			schema={new ZodProvider(TrainingForm)}
			defaultValues={{ duration: 60 }}
			onSubmit={save}
		/>
	);
}
