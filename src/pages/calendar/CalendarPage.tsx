import { Schedule, type ScheduleEventData } from "@mantine/schedule";
import type { Temporal } from "temporal-polyfill";
import { useTrainings } from "@/hooks/trainings";
import { fullName } from "@/lib/schemas/customer";
import type { TrainingWithCustomer } from "@/lib/schemas/training";

function toDate(instant: Temporal.Instant): Date {
	return new Date(instant.epochMilliseconds);
}

function toEvent(training: TrainingWithCustomer): ScheduleEventData {
	return {
		id: training.id,
		title: `${training.activity} / ${fullName(training.customer)}`,
		start: toDate(training.date),
		end: toDate(training.date.add(training.duration)),
		color: "blue",
	};
}

/** All trainings on a month, week or day calendar. Read-only. */
export function CalendarPage() {
	const { data } = useTrainings();
	return <Schedule events={data.map(toEvent)} defaultView="week" />;
}
