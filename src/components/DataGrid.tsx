import { Stack, TextInput, useComputedColorScheme } from "@mantine/core";
import { IconSearch } from "@tabler/icons-react";
import {
	type CellEditRequestEvent,
	type ColDef,
	colorSchemeDark,
	colorSchemeLight,
	themeQuartz,
} from "ag-grid-community";
import { AgGridReact } from "ag-grid-react";
import { useState } from "react";
import { Temporal } from "temporal-polyfill";
import { formatDateTime } from "@/lib/dates";

const lightTheme = themeQuartz.withPart(colorSchemeLight);
const darkTheme = themeQuartz.withPart(colorSchemeDark);

const defaultColDef: ColDef = { flex: 1, minWidth: 120 };

const columnTypes: Record<string, ColDef> = {
	/** Temporal.Instant shown and searched as dd.mm.yyyy hh:mm, sorted by time. */
	dateTime: {
		valueFormatter: ({ value }) => formatDateTime(value),
		getQuickFilterText: ({ value }) => formatDateTime(value),
		comparator: Temporal.Instant.compare,
	},
};

type Props<T> = {
	data: T[];
	columns: ColDef<T>[];
	/** Stable row identity, so rows are updated in place after a refetch. */
	getRowId: (row: T) => string;
	/**
	 * Called when a cell edit is committed (Enter). The grid never changes
	 * `data` itself: the handler saves to the server and the refetch shows it.
	 */
	onEdit?: (event: CellEditRequestEvent<T>) => void;
};

/** Sortable grid with one search box over all columns. */
export function DataGrid<T>({ data, columns, getRowId, onEdit }: Props<T>) {
	const [search, setSearch] = useState("");
	const colorScheme = useComputedColorScheme("light");

	return (
		<Stack>
			<TextInput
				placeholder="Search"
				leftSection={<IconSearch size={16} />}
				value={search}
				onChange={(event) => setSearch(event.currentTarget.value)}
			/>
			{/* Grows to fit all rows, so the page scrolls. Fine for small lists. */}
			<AgGridReact
				domLayout="autoHeight"
				defaultColDef={defaultColDef}
				columnTypes={columnTypes}
				theme={colorScheme === "dark" ? darkTheme : lightTheme}
				rowData={data}
				columnDefs={columns}
				quickFilterText={search}
				getRowId={({ data }) => getRowId(data)}
				readOnlyEdit
				onCellEditRequest={onEdit}
				pagination
				paginationPageSize={10}
				paginationPageSizeSelector={[5, 10, 20, 50]}
			/>
		</Stack>
	);
}
