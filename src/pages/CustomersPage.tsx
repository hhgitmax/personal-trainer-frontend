import type { ColDef } from "ag-grid-community";
import { DataGrid } from "@/components/DataGrid";
import { useCustomers } from "@/hooks/customers";
import type { CustomerWithId } from "@/lib/schemas/customer";

const columns: ColDef<CustomerWithId>[] = [
	{ field: "firstname", headerName: "First name" },
	{ field: "lastname", headerName: "Last name" },
	{ field: "email" },
	{ field: "phone" },
	{ field: "streetaddress", headerName: "Address" },
	{ field: "postcode" },
	{ field: "city" },
];

export function CustomersPage() {
	const { data } = useCustomers();
	return (
		<DataGrid
			data={data}
			columns={columns}
			getRowId={(row) => row.id.toString()}
		></DataGrid>
	);
}
