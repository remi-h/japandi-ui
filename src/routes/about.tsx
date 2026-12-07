import { createFileRoute, Link } from "@tanstack/react-router";

import { Button, Container, Hanko, Separator } from "@/components";
import { PageIntro } from "@/site";

export const Route = createFileRoute("/about")({
	head: () => ({ meta: [{ title: "About — Japandi UI" }] }),
	component: About,
});

const references = [
	[
		"Shoji 障子",
		"Paper sliding screens on a kumiko lattice — the Shoji surface and its five lattice patterns.",
	],
	[
		"Tatami 畳",
		"Rush mats of 1 : 2, laid so four corners never meet — the Tatami layout and the system's proportions.",
	],
	["Fusuma 襖", "Opaque sliding doors that divide a room — tabs that slide."],
	["Noren 暖簾", "Split curtains over a shop doorway — navigation."],
	[
		"Tokonoma 床の間",
		"The alcove for a single object — the one highlighted thing on a page.",
	],
	[
		"Hanko 判子 & Ensō 円相",
		"The seal and the brushed circle — badges and progress.",
	],
];

function About() {
	return (
		<Container size="md">
			<PageIntro kanji="記" title="About">
				Japandi UI is a design system that takes Japanese architecture
				literally.
			</PageIntro>

			<div className="space-y-6 text-lg leading-relaxed">
				<p>
					“Japandi” usually means beige walls and a rounded sofa. I wanted to go
					back to the source: the traditional Japanese room, where nearly every
					element is both structure and ornament, and where the whole house is
					proportioned from a single module — the tatami mat.
				</p>
				<p className="text-muted-foreground">
					So instead of starting from a generic component kit and recolouring
					it, every piece here starts from a real thing in that room, and
					borrows its behaviour as well as its look. Screens are paper on a
					lattice. Layouts are counted in mats and obey the same laying rules a
					carpenter would. Doors slide. Curtains hang. Seals are pressed
					slightly crooked. The Scandinavian half is in the restraint: warm
					neutrals, honest materials, nothing that does not need to be there.
				</p>
			</div>

			<Separator variant="ink" className="my-14 w-24" />

			<h2 className="font-serif text-2xl font-semibold tracking-wide">
				What it borrows from
			</h2>
			<dl className="mt-8 divide-y divide-line border-y border-line">
				{references.map(([term, def]) => (
					<div
						key={term}
						className="grid gap-1 py-4 sm:grid-cols-[13rem_1fr] sm:gap-6"
					>
						<dt className="font-medium">{term}</dt>
						<dd className="text-muted-foreground">{def}</dd>
					</div>
				))}
			</dl>

			<div className="mt-14 flex flex-wrap items-center gap-4">
				<Hanko tone="ink">v0.2</Hanko>
				<p className="text-muted-foreground">
					Built with React 19, Radix primitives and Tailwind CSS v4. Open source
					and still growing, one room at a time.
				</p>
			</div>
			<div className="mt-8 flex flex-wrap gap-3">
				<Button asChild>
					<Link to="/components">Browse components</Link>
				</Button>
				<Button asChild variant="paper">
					<a href="https://github.com/remi-h/japandi-ui">Source on GitHub</a>
				</Button>
			</div>
		</Container>
	);
}
