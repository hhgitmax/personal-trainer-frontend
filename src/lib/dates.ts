import dayjs from "dayjs";
import { Temporal } from "temporal-polyfill";

export function formatDateTime(instant: Temporal.Instant): string {
	return dayjs(instant.epochMilliseconds).format("DD.MM.YYYY HH:mm");
}

/** Mantine DateTimePicker value ("YYYY-MM-DD HH:mm:ss", local time) to an instant. */
export function fromPickerValue(value: string): Temporal.Instant {
	return Temporal.PlainDateTime.from(value.replace(" ", "T"))
		.toZonedDateTime(Temporal.Now.timeZoneId())
		.toInstant();
}
