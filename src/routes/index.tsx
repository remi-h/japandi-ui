import { createFileRoute, Link } from "@tanstack/react-router";

import {
	Button,
	Container,
	Enso,
	Hanko,
	Separator,
	Shoji,
	Tatami,
	Tategaki,
	Tokonoma,
} from "@/components";
import { CodeBlock } from "@/site";

export const Route = createFileRoute("/")({ component: Home });

const principles = [
	{
		kanji: "間",
		reading: "ma",
		title: "The interval",
		body: "Space is a material, not what is left over. Spacing is generous and deliberate, and components never crowd their own edges.",
	},
	{
		kanji: "障子",
		reading: "shōji",
		title: "Light through paper",
		body: "Surfaces are paper on a wooden lattice: warm, matte, never glossy. The grid is shown, not hidden — the structure is part of the beauty.",
	},
	{
		kanji: "畳",
		reading: "tatami",
		title: "The module",
		body: "A room is measured in mats of 1 : 2. Layouts are built from the same proportion and keep the old rule that four corners never meet.",
	},
	{
		kanji: "侘寂",
		reading: "wabi-sabi",
		title: "Honest imperfection",
		body: "A seal pressed slightly off-true, an ensō left open, paper with fibres in it. Restraint, with the mark of a hand.",
	},
];

function Home() {
	return (
		<>
			{/* Hero */}
			<Container
				size="xl"
				className="grid items-center gap-12 pt-14 pb-20 lg:grid-cols-[1.15fr_1fr] lg:gap-16 lg:pt-24"
			>
				<div>
					<p className="mb-6 flex items-center gap-3 text-sm tracking-[0.2em] text-muted-foreground uppercase">
						<Hanko tilt>和</Hanko>
						Design system · v0.2
					</p>
					<h1 className="font-serif text-[2.6rem] leading-[1.15] font-semibold tracking-wide sm:text-6xl">
						Interfaces built the way a room is built.
					</h1>
					<p className="mt-7 max-w-xl text-lg leading-relaxed text-muted-foreground">
						Japandi UI is a React design system drawn from Japanese
						architecture. Its surfaces are shoji paper, its layouts are measured
						in tatami, its tabs slide like fusuma — and its proportions come
						from the room, not from a spreadsheet.
					</p>
					<div className="mt-10 flex flex-wrap gap-3">
						<Button asChild size="lg">
							<Link to="/components">Browse components</Link>
						</Button>
						<Button asChild size="lg" variant="paper">
							<Link to="/foundations">Read the foundations</Link>
						</Button>
					</div>
				</div>

				<Shoji
					lit
					pattern="aragumi"
					className="relative mx-auto aspect-[3/4] w-full max-w-sm lg:max-w-none"
				>
					<div className="absolute top-6 right-6 flex gap-3">
						<Tategaki className="text-3xl tracking-[0.3em]">障子</Tategaki>
						<Tategaki className="text-xs tracking-[0.3em] text-muted-foreground">
							しょうじ
						</Tategaki>
					</div>
					<p className="absolute bottom-5 left-6 text-xs tracking-wider text-muted-foreground">
						&lt;Shoji pattern="aragumi" lit /&gt;
					</p>
				</Shoji>
			</Container>

			{/* Principles */}
			<section
				aria-labelledby="principles"
				className="border-y border-line bg-surface"
			>
				<Container size="xl" className="py-20">
					<h2
						id="principles"
						className="font-serif text-3xl font-semibold tracking-wide"
					>
						Four ideas, taken from the room
					</h2>
					<div className="mt-12 grid gap-x-12 gap-y-14 sm:grid-cols-2 lg:grid-cols-4">
						{principles.map((p) => (
							<article key={p.reading}>
								<div className="flex items-baseline gap-3">
									<span className="font-serif text-4xl">{p.kanji}</span>
									<span className="text-sm italic text-muted-foreground">
										{p.reading}
									</span>
								</div>
								<Separator variant="ink" className="my-5 w-16" />
								<h3 className="font-medium tracking-wide">{p.title}</h3>
								<p className="mt-2 leading-relaxed text-muted-foreground">
									{p.body}
								</p>
							</article>
						))}
					</div>
				</Container>
			</section>

			{/* Tatami layout */}
			<Container
				size="xl"
				className="grid gap-12 py-24 lg:grid-cols-[1fr_1.6fr] lg:items-center"
			>
				<div>
					<h2 className="font-serif text-3xl font-semibold tracking-wide">
						Layout, measured in mats
					</h2>
					<p className="mt-5 leading-relaxed text-muted-foreground">
						<code className="text-foreground">&lt;Tatami&gt;</code> lays its
						children out as a real room. A six-mat room is four half-mats wide
						and three deep; the mats turn around each other so that seams meet
						in a T, never a cross — the <em>shūgijiki</em> arrangement
						considered auspicious for living rooms.
					</p>
					<p className="mt-4 leading-relaxed text-muted-foreground">
						Mats laid in different directions catch light differently, so they
						are shaded differently too. On narrow screens the room folds into a
						single row of mats.
					</p>
					<Button asChild variant="paper" className="mt-8">
						<Link to="/components" hash="tatami">
							Tatami documentation
						</Link>
					</Button>
				</div>
				<Tatami jo={6}>
					<Stat label="Room" value="6 jō" note="≈ 10.9 m² in Kyōma size" />
					<Stat label="Mat" value="1 : 2" note="191 × 95.5 cm" />
					<div className="flex h-full items-center gap-4">
						<Enso value={72} size={56} label="Example progress" />
						<div className="text-sm">
							<div className="font-medium">Ensō</div>
							<div className="text-muted-foreground">72%</div>
						</div>
					</div>
					<Stat label="Seams" value="T only" note="no four corners meet" />
					<div className="flex h-full flex-wrap items-center gap-2">
						<Hanko>承認</Hanko>
						<Hanko tone="ink" variant="solid">
							済
						</Hanko>
						<Hanko tone="ai" shape="round" tilt>
							新
						</Hanko>
					</div>
					<Stat label="Heri" value="Kon" note="border cloth" />
				</Tatami>
			</Container>

			{/* Install */}
			<Container size="lg" className="pb-8">
				<Tokonoma>
					<p className="text-sm tracking-[0.2em] text-muted-foreground uppercase">
						In the alcove
					</p>
					<h2 className="mt-3 font-serif text-3xl font-semibold tracking-wide">
						Bring it into your room
					</h2>
					<p className="mt-4 max-w-md leading-relaxed text-muted-foreground">
						React 19 and Tailwind CSS v4. Import the stylesheet once, after
						Tailwind.
					</p>
					<div className="mt-8 grid w-full max-w-lg gap-3 text-left">
						<CodeBlock code="pnpm add @remih/japandi-ui" />
						<CodeBlock
							code={`@import "tailwindcss";\n@import "@remih/japandi-ui/styles.css";`}
						/>
					</div>
				</Tokonoma>
			</Container>
		</>
	);
}

function Stat({
	label,
	value,
	note,
}: {
	label: string;
	value: string;
	note: string;
}) {
	return (
		<div className="flex h-full flex-col justify-center">
			<div className="text-xs tracking-[0.15em] text-foreground/70 uppercase">
				{label}
			</div>
			<div className="mt-1 font-serif text-2xl font-semibold">{value}</div>
			<div className="text-xs text-foreground/70">{note}</div>
		</div>
	);
}
