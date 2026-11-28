import { AutoForm as MantineAutoForm } from "@autoform/mantine/tanstack-form";
import type {
	AutoFormFieldProps,
	ExtendableAutoFormProps,
} from "@autoform/react";
import { useFieldTanStack } from "@autoform/react/tanstack-form";
import { DateTimePicker } from "@mantine/dates";

/**
 * Date and time picker. The value is the picker's own string,
 * "YYYY-MM-DD HH:mm:ss" in local time (see `fromPickerValue`).
 */
function DateTimeField({ id, label, error, parsedField }: AutoFormFieldProps) {
	const { field } = useFieldTanStack({ name: id });
	return (
		<DateTimePicker
			label={label}
			error={error}
			withAsterisk={parsedField.required}
			valueFormat="DD.MM.YYYY HH:mm"
			value={field.value ?? null}
			onChange={field.onChange}
			onBlur={field.onBlur}
		/>
	);
}

/** Form generated from a Zod schema, with Mantine inputs. */
export function AutoForm(
	props: ExtendableAutoFormProps<Record<string, unknown>>,
) {
	return (
		<MantineAutoForm
			withSubmit
			// define a new type to build a form with
			formComponents={{ datetime: DateTimeField }}
			// Keep "" as "" to not confuse zod defaults
			formProps={{ removeEmptyValue: false }}
			{...props}
		/>
	);
}
