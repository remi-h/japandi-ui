import { createFileRoute, Link } from "@tanstack/react-router";

import { Button, Container, Tatami } from "@/components";

export const Route = createFileRoute("/$")({
	head: () => ({ meta: [{ title: "Empty room — Japandi UI" }] }),
	component: NotFound,
});

function NotFound() {
	return (
		<Container
			size="md"
			className="grid items-center gap-12 py-20 sm:grid-cols-[1fr_14rem] sm:py-28"
		>
			<div>
				<p className="font-serif text-6xl text-muted-foreground">404</p>
				<h1 className="mt-4 font-serif text-3xl font-semibold tracking-wide">
					This room is empty.
				</h1>
				<p className="mt-4 max-w-sm leading-relaxed text-muted-foreground">
					Nothing has been placed on these mats. The page may have moved to
					another room, or never been built.
				</p>
				<Button asChild className="mt-8">
					<Link to="/">Return to the entrance</Link>
				</Button>
			</div>
			<Tatami
				jo={4.5}
				collapse={false}
				aria-hidden="true"
				className="w-full max-w-56"
			/>
		</Container>
	);
}
