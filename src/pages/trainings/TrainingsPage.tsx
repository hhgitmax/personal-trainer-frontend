import type { ColDef } from "ag-grid-community";
import { DataGrid } from "@/components/DataGrid";
import { useTrainings } from "@/hooks/trainings";
import { fullName } from "@/lib/schemas/customer";
import type { TrainingWithCustomer } from "@/lib/schemas/training";
import { TrainingActions } from "./TrainingActions";

const columns: ColDef<TrainingWithCustomer>[] = [
	{
		headerName: "Actions",
		cellRenderer: TrainingActions,
		sortable: false,
		flex: 0,
		width: 90,
		getQuickFilterText: () => "",
	},
	{ field: "date", type: "dateTime", sort: "desc" },
	{
		headerName: "Duration (min)",
		valueGetter: ({ data }) => data?.duration.total("minutes"),
	},
	{ field: "activity" },
	{
		headerName: "Customer",
		// A training can outlive its customer, so customer may be null.
		valueGetter: ({ data }) => (data?.customer ? fullName(data.customer) : "-"),
	},
];

export function TrainingsPage() {
	const { data } = useTrainings();
	return (
		<DataGrid
			data={data}
			columns={columns}
			getRowId={(row) => row.id.toString()}
		/>
	);
}
