import { ZodProvider } from "@autoform/zod";
import { Button, Group, Stack } from "@mantine/core";
import { modals } from "@mantine/modals";
import { notifications } from "@mantine/notifications";
import { IconPlus } from "@tabler/icons-react";
import type { CellEditRequestEvent, ColDef } from "ag-grid-community";
import { AutoForm } from "@/components/AutoForm";
import { DataGrid } from "@/components/DataGrid";
import {
	useAddCustomer,
	useCustomers,
	useUpdateCustomer,
} from "@/hooks/customers";
import { Customer, type CustomerWithId } from "@/lib/schemas/customer";
import { CustomerActions } from "./CustomerActions";

const columns: ColDef<CustomerWithId>[] = [
	{
		headerName: "Actions",
		cellRenderer: CustomerActions,
		sortable: false,
		flex: 0,
		width: 100,
		// Buttons have no text to search.
		getQuickFilterText: () => "",
	},
	{ field: "firstname", headerName: "First name", editable: true },
	{ field: "lastname", headerName: "Last name", editable: true },
	{ field: "email", editable: true },
	{ field: "phone", editable: true },
	{ field: "streetaddress", headerName: "Address", editable: true },
	{ field: "postcode", editable: true },
	{ field: "city", editable: true },
];

export function CustomersPage() {
	const { data } = useCustomers();
	const update = useUpdateCustomer();

	function onEdit({
		data,
		colDef,
		newValue,
	}: CellEditRequestEvent<CustomerWithId>) {
		const key = colDef.field;
		if (!data || !key) return;

		const customer = Customer.safeParse({ ...data, [key]: newValue });
		if (!customer.success) {
			notifications.show({
				color: "red",
				title: "Not saved",
				message: customer.error.issues[0].message,
			});
			return;
		}
		update.mutate({ ...customer.data, id: data.id });
	}

	function openAddCustomer() {
		modals.open({ title: "Add customer", children: <AddCustomerForm /> });
	}

	return (
		<Stack>
			<Group>
				<Button leftSection={<IconPlus size={16} />} onClick={openAddCustomer}>
					Add customer
				</Button>
			</Group>
			<DataGrid
				data={data}
				columns={columns}
				getRowId={(row) => row.id.toString()}
				onEdit={onEdit}
			/>
		</Stack>
	);
}

function AddCustomerForm() {
	const add = useAddCustomer();

	function save(values: unknown) {
		add.mutate(Customer.parse(values), { onSuccess: () => modals.closeAll() });
	}

	return <AutoForm schema={new ZodProvider(Customer)} onSubmit={save} />;
}
