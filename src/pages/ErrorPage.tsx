import { Button, Stack, Text, Title } from "@mantine/core";
import { isRouteErrorResponse, Link, useRouteError } from "react-router";

/** Shown by the router for unknown URLs and for crashes while rendering. */
export function ErrorPage() {
	const error = useRouteError();

	return (
		<Stack align="center" mt="xl">
			<Title order={2}>Something went wrong</Title>
			<Text c="dimmed">{describe(error)}</Text>
			<Button component={Link} to="/">
				Back to start
			</Button>
		</Stack>
	);
}

function describe(error: unknown): string {
	if (isRouteErrorResponse(error)) return `${error.status} ${error.statusText}`;
	if (error instanceof Error) return error.message;
	return "Unknown error";
}
