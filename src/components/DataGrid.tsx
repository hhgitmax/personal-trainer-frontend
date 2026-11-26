import { Stack, TextInput, useComputedColorScheme } from "@mantine/core";
import { IconSearch } from "@tabler/icons-react";
import {
	type ColDef,
	colorSchemeDark,
	colorSchemeLight,
	themeQuartz,
} from "ag-grid-community";
import { AgGridReact } from "ag-grid-react";
import { useState } from "react";

const lightTheme = themeQuartz.withPart(colorSchemeLight);
const darkTheme = themeQuartz.withPart(colorSchemeDark);

type Props<T> = {
	data: T[];
	columns: ColDef<T>[];
	/** Stable row identity, so rows are updated in place after a refetch. */
	getRowId: (row: T) => string;
};

/** Sortable grid with one search box over all columns. */
export function DataGrid<T>({ data, columns, getRowId }: Props<T>) {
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
				theme={colorScheme === "dark" ? darkTheme : lightTheme}
				rowData={data}
				columnDefs={columns}
				quickFilterText={search}
				getRowId={({ data }) => getRowId(data)}
			/>
		</Stack>
	);
}
