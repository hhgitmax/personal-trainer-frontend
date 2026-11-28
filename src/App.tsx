import {
	AppShell,
	Burger,
	Center,
	Group,
	Loader,
	NavLink,
	Title,
} from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import { Suspense } from "react";
import { Link, Outlet, useLocation } from "react-router";

/** Navbar links. Kept apart from the routes: the menu decides order and labels. */
const links = [
	{ to: "/customers", label: "Customers" },
	{ to: "/trainings", label: "Trainings" },
	{ to: "/calendar", label: "Calendar" },
	{ to: "/statistics", label: "Statistics" },
];

/** Layout route: header and navbar around the current page. */
export function App() {
	const { pathname } = useLocation();
	// Navbar open state. Only matters on small screens, where the navbar is hidden by default.
	const [opened, { toggle, close }] = useDisclosure();

	const loader = (
		<Center h="50vh">
			<Loader />
		</Center>
	);

	return (
		<AppShell
			header={{ height: 60 }}
			navbar={{ width: 150, breakpoint: "sm", collapsed: { mobile: !opened } }}
			padding="md"
		>
			<AppShell.Header>
				<Group h="100%" px="md">
					<Burger opened={opened} onClick={toggle} hiddenFrom="sm" size="sm" />
					<Title order={3}>Personal Trainer</Title>
				</Group>
			</AppShell.Header>

			<AppShell.Navbar p="sm">
				{links.map((link) => (
					<NavLink
						key={link.to}
						component={Link}
						to={link.to}
						label={link.label}
						active={pathname === link.to}
						// Hide the mobile menu after picking a page.
						onClick={close}
					/>
				))}
			</AppShell.Navbar>

			<AppShell.Main>
				<Suspense key={pathname} fallback={loader}>
					<Outlet />
				</Suspense>
			</AppShell.Main>
		</AppShell>
	);
}
