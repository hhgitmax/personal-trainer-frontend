import { BarChart } from "@mantine/charts";
import { groupBy, sumBy } from "es-toolkit";
import { useTrainings } from "@/hooks/trainings";

export function StatisticsPage() {
	const { data } = useTrainings();
	const groups = groupBy(data, (item) => item.activity);
	const stats = Object.entries(groups).map(([activity, items]) => ({
		activity,
		duration: sumBy(items, (item) => item.duration.total("minutes")),
	}));

	return (
		<BarChart
			h={"40vh"}
			data={stats}
			dataKey="activity"
			series={[{ label: "Duration", name: "duration", color: "blue.6" }]}
			yAxisLabel="Duration (min)"
			textColor="gray.3"
		/>
	);
}
