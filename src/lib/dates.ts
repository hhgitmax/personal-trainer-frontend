import dayjs from "dayjs";
import type { Temporal } from "temporal-polyfill";

export function formatDateTime(instant: Temporal.Instant): string {
	return dayjs(instant.epochMilliseconds).format("DD.MM.YYYY HH:mm");
}
