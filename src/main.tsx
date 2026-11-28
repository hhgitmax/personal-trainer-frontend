import "@mantine/core/styles.css";
import "@mantine/dates/styles.css";
import "@mantine/schedule/styles.css";
import "@mantine/charts/styles.css";
import "@mantine/notifications/styles.css";

import { MantineProvider } from "@mantine/core";
import { ModalsProvider } from "@mantine/modals";
import { Notifications, notifications } from "@mantine/notifications";
import {
	MutationCache,
	QueryClient,
	QueryClientProvider,
} from "@tanstack/react-query";
import { AllCommunityModule, ModuleRegistry } from "ag-grid-community";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { createBrowserRouter, Navigate, RouterProvider } from "react-router";
import { App } from "./App";
import { CalendarPage } from "./pages/calendar/CalendarPage";
import { CustomersPage } from "./pages/customers/CustomersPage";
import { ErrorPage } from "./pages/ErrorPage";
import { StatisticsPage } from "./pages/statistics/StatisticsPage";
import { TrainingsPage } from "./pages/trainings/TrainingsPage";

const root = document.getElementById("root");
if (!root) throw new Error("Root element #root not found");

// AG Grid features are modules. Register all free ones once, before any grid renders.
ModuleRegistry.registerModules([AllCommunityModule]);

// Any failed write shows a toast. Failed reads are shown by the page itself.
const queryClient = new QueryClient({
	mutationCache: new MutationCache({
		onError(error) {
			notifications.show({
				color: "red",
				title: "Request failed",
				message: error.message,
			});
		},
	}),
});

const router = createBrowserRouter([
	{
		path: "/",
		Component: App,
		// Graceful error handling
		ErrorBoundary: ErrorPage,
		children: [
			{ index: true, element: <Navigate to="/customers" replace /> },
			{ path: "customers", Component: CustomersPage, ErrorBoundary: ErrorPage },
			{ path: "trainings", Component: TrainingsPage, ErrorBoundary: ErrorPage },
			{ path: "calendar", Component: CalendarPage, ErrorBoundary: ErrorPage },
			{
				path: "statistics",
				Component: StatisticsPage,
				ErrorBoundary: ErrorPage,
			},
		],
	},
]);

createRoot(root).render(
	<StrictMode>
		<QueryClientProvider client={queryClient}>
			<MantineProvider defaultColorScheme="auto">
				<ModalsProvider>
					<Notifications />
					<RouterProvider router={router} />
				</ModalsProvider>
			</MantineProvider>
		</QueryClientProvider>
	</StrictMode>,
);
