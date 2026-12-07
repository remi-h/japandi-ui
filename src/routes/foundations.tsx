import { createFileRoute } from "@tanstack/react-router";

import {
	Container,
	Separator,
	Shoji,
	type ShojiPattern,
	Tatami,
	type TatamiSize,
} from "@/components";
import { PageIntro, SectionHeading } from "@/site";

export const Route = createFileRoute("/foundations")({
	head: () => ({ meta: [{ title: "Foundations — Japandi UI" }] }),
	component: Foundations,
});

const colours = [
	{
		kanji: "墨",
		name: "Sumi",
		hex: "#26231F",
		swatch: "bg-sumi",
		role: "Ink. Text and primary actions.",
	},
	{
		kanji: "薄墨",
		name: "Usuzumi",
		hex: "#645D53",
		swatch: "bg-usuzumi",
		role: "Diluted ink. Secondary text.",
	},
	{
		kanji: "和紙",
		name: "Washi",
		hex: "#F4EFE4",
		swatch: "bg-washi",
		role: "Handmade paper. The page.",
	},
	{
		kanji: "生成り",
		name: "Kinari",
		hex: "#FBF8F1",
		swatch: "bg-kinari",
		role: "Undyed cloth. Raised surfaces and fields.",
	},
	{
		kanji: "檜",
		name: "Hinoki",
		hex: "#CDB48E",
		swatch: "bg-hinoki",
		role: "Cypress. Kumiko lattice bars.",
	},
	{
		kanji: "杉",
		name: "Sugi",
		hex: "#8B6B4A",
		swatch: "bg-sugi",
		role: "Cedar. Frames, posts and rails.",
	},
	{
		kanji: "土壁",
		name: "Tsuchikabe",
		hex: "#DED3BD",
		swatch: "bg-tsuchikabe",
		role: "Clay wall. The inside of an alcove.",
	},
	{
		kanji: "藺草",
		name: "Igusa",
		hex: "#B3B27C",
		swatch: "bg-igusa",
		role: "Rush. Tatami, before the sun fades it.",
	},
	{
		kanji: "紺",
		name: "Kon",
		hex: "#283246",
		swatch: "bg-kon",
		role: "Navy. Heri, the border cloth of a mat.",
	},
	{
		kanji: "藍",
		name: "Ai",
		hex: "#2E4E6E",
		swatch: "bg-ai",
		role: "Indigo. Noren, links and focus.",
	},
	{
		kanji: "弁柄",
		name: "Bengara",
		hex: "#9B3F24",
		swatch: "bg-bengara",
		role: "Red oxide. Destructive actions.",
	},
	{
		kanji: "朱",
		name: "Shu",
		hex: "#C2452D",
		swatch: "bg-shu",
		role: "Vermilion seal ink. Hanko, marks.",
	},
];

const sizes = [
	{
		name: "Kyōma",
		kanji: "京間",
		size: "191 × 95.5 cm",
		where: "Kyoto and western Japan",
	},
	{
		name: "Chūkyōma",
		kanji: "中京間",
		size: "182 × 91 cm",
		where: "Nagoya region",
	},
	{
		name: "Edoma",
		kanji: "江戸間",
		size: "176 × 88 cm",
		where: "Tokyo and eastern Japan",
	},
];

const rooms: { jo: TatamiSize; name: string }[] = [
	{ jo: 2, name: "二畳" },
	{ jo: 3, name: "三畳" },
	{ jo: 4.5, name: "四畳半" },
	{ jo: 6, name: "六畳" },
	{ jo: 8, name: "八畳" },
];

const lattices: {
	pattern: ShojiPattern;
	kanji: string;
	name: string;
	note: string;
}[] = [
	{
		pattern: "aragumi",
		kanji: "荒組",
		name: "Aragumi",
		note: "The everyday coarse grid. The default.",
	},
	{
		pattern: "masu",
		kanji: "桝組",
		name: "Masugumi",
		note: "Square cells, like a wooden measuring box.",
	},
	{
		pattern: "yokoshige",
		kanji: "横繁",
		name: "Yokoshige",
		note: "Dense horizontal bars. Calm, low, wide.",
	},
	{
		pattern: "tateshige",
		kanji: "縦繁",
		name: "Tateshige",
		note: "Dense vertical bars. Tall and formal.",
	},
	{
		pattern: "fukiyose",
		kanji: "吹寄せ",
		name: "Fukiyose",
		note: "Bars gathered in pairs, as if blown together.",
	},
	{
		pattern: "none",
		kanji: "無地",
		name: "Plain",
		note: "Paper in a frame, for dense content.",
	},
];

const toc = [
	["colour", "Colour"],
	["type", "Type"],
	["proportion", "Proportion"],
	["lattice", "Lattice"],
	["motion", "Motion"],
] as const;

function Foundations() {
	return (
		<Container size="xl">
			<PageIntro kanji="礎" title="Foundations">
				The foundation stones (<em>ishizue</em>) a room stands on: the colours
				of its materials, the proportion of its mats, the lattice of its screens
				and the way its doors move.
			</PageIntro>

			<nav
				aria-label="On this page"
				className="mb-16 flex flex-wrap gap-x-6 gap-y-2 text-sm"
			>
				{toc.map(([id, label]) => (
					<a
						key={id}
						href={`#${id}`}
						className="text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
					>
						{label}
					</a>
				))}
			</nav>

			<section className="py-12">
				<SectionHeading id="colour" title="Colour" kanji="色" reading="iro">
					Every colour is a material or a traditional dye found in the room. The
					hex values are our reading of each, tuned for screen contrast. In
					lamplight (dark mode) the same roles shift warm, as paper does when an
					andon is lit behind it.
				</SectionHeading>
				<div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
					{colours.map((c) => (
						<div
							key={c.name}
							className="overflow-hidden rounded-sm border border-line bg-surface"
						>
							<div className={`h-20 ${c.swatch} border-b border-line`} />
							<div className="p-4">
								<div className="flex items-baseline justify-between gap-2">
									<span className="font-medium">
										{c.name}{" "}
										<span className="ml-1 font-serif text-muted-foreground">
											{c.kanji}
										</span>
									</span>
									<span className="font-mono text-xs text-muted-foreground">
										{c.hex}
									</span>
								</div>
								<p className="mt-1.5 text-sm leading-snug text-muted-foreground">
									{c.role}
								</p>
							</div>
						</div>
					))}
				</div>
			</section>

			<Separator variant="ink" className="my-8 opacity-60" />

			<section className="py-12">
				<SectionHeading id="type" title="Type" kanji="書体" reading="shotai">
					Two faces with the same root. A Mincho serif for headings, carrying
					the stroke contrast of the brush; a gothic sans for reading, set with
					a little extra air between letters.
				</SectionHeading>
				<div className="grid gap-6 lg:grid-cols-2">
					<div className="rounded-sm border border-line bg-surface p-8">
						<div className="text-xs tracking-[0.2em] text-muted-foreground uppercase">
							Display · Shippori Mincho
						</div>
						<div className="mt-5 font-serif text-5xl font-semibold">間と光</div>
						<div className="mt-3 font-serif text-3xl">Light through paper</div>
						<code className="mt-6 block text-xs text-muted-foreground">
							font-serif
						</code>
					</div>
					<div className="rounded-sm border border-line bg-surface p-8">
						<div className="text-xs tracking-[0.2em] text-muted-foreground uppercase">
							Text · Zen Kaku Gothic New
						</div>
						<p className="mt-5 text-lg leading-relaxed">
							A room is not decorated; it is arranged. What is left out matters
							as much as what is put in.
						</p>
						<p className="mt-3 leading-relaxed text-muted-foreground">
							部屋は飾るものではなく、整えるもの。
						</p>
						<code className="mt-6 block text-xs text-muted-foreground">
							font-sans
						</code>
					</div>
				</div>
			</section>

			<Separator variant="ink" className="my-8 opacity-60" />

			<section className="py-12">
				<SectionHeading
					id="proportion"
					title="Proportion"
					kanji="畳割"
					reading="tatami-wari"
				>
					Japanese rooms are designed from the mat outward — a method called{" "}
					<em>tatami-wari</em>. A mat is always twice as long as it is wide, and
					rooms are named by how many mats they hold: one <em>jō</em> is one
					mat. The system's layouts, aspect ratios and the{" "}
					<code>aspect-tatami</code> utility all use the same 1 : 2.
				</SectionHeading>

				<div className="grid gap-8 lg:grid-cols-[1fr_2fr]">
					<div className="space-y-4">
						{sizes.map((s) => (
							<div
								key={s.name}
								className="flex items-center gap-5 rounded-sm border border-line bg-surface p-4"
							>
								<div className="aspect-tatami w-20 shrink-0 bg-tatami shadow-[inset_0_4px_0_var(--jp-heri),inset_0_-4px_0_var(--jp-heri)]" />
								<div>
									<div className="font-medium">
										{s.name}{" "}
										<span className="font-serif text-muted-foreground">
											{s.kanji}
										</span>
									</div>
									<div className="text-sm text-muted-foreground">
										{s.size} · {s.where}
									</div>
								</div>
							</div>
						))}
						<p className="text-sm leading-relaxed text-muted-foreground">
							Mat sizes differ by region, but the ratio never does. That is what
							makes it a good module.
						</p>
					</div>

					<div className="grid grid-cols-2 items-end gap-6 sm:grid-cols-3 lg:grid-cols-5">
						{rooms.map((r) => (
							<figure key={r.jo}>
								<Tatami jo={r.jo} collapse={false} aria-hidden="true" />
								<figcaption className="mt-3 text-sm">
									<span className="font-serif text-base">{r.name}</span>
									<span className="ml-2 text-muted-foreground">{r.jo} jō</span>
								</figcaption>
							</figure>
						))}
					</div>
				</div>
				<p className="mt-8 max-w-2xl text-sm leading-relaxed text-muted-foreground">
					Each plan follows <em>shūgijiki</em> 祝儀敷き: no point where the
					corners of four mats meet. A cross-shaped seam (<em>fushūgijiki</em>)
					was traditionally reserved for funerals and temple halls. The rule is
					enforced by the system's test suite.
				</p>
			</section>

			<Separator variant="ink" className="my-8 opacity-60" />

			<section className="py-12">
				<SectionHeading
					id="lattice"
					title="Lattice"
					kanji="組子"
					reading="kumiko"
				>
					Shoji are made of thin wooden bars, <em>kumiko</em>, joined without
					nails and backed with paper. The bar pattern sets the mood of a
					screen. Each is available as the <code>pattern</code> of a{" "}
					<code>&lt;Shoji&gt;</code>.
				</SectionHeading>
				<div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
					{lattices.map((l) => (
						<figure key={l.pattern}>
							<Shoji pattern={l.pattern} className="aspect-[4/3]" />
							<figcaption className="mt-3">
								<div className="font-medium">
									{l.name}{" "}
									<span className="ml-1 font-serif text-muted-foreground">
										{l.kanji}
									</span>
								</div>
								<div className="text-sm text-muted-foreground">{l.note}</div>
							</figcaption>
						</figure>
					))}
				</div>
			</section>

			<Separator variant="ink" className="my-8 opacity-60" />

			<section className="py-12">
				<SectionHeading id="motion" title="Motion" kanji="動き" reading="ugoki">
					Things in a Japanese room slide; they do not pop, bounce or zoom.
					Doors run along a track and settle softly at the end of it. Dialogs
					and tab panels arrive sideways on the <code>--ease-door</code> curve,
					and every movement is switched off under{" "}
					<code>prefers-reduced-motion</code>.
				</SectionHeading>
				<div className="grid gap-4 text-sm sm:grid-cols-3">
					{[
						["Door open", "420 ms", "cubic-bezier(.22, .8, .24, 1)"],
						["Door close", "260 ms", "ease-in"],
						["Panel slide", "380 ms", "cubic-bezier(.22, .8, .24, 1)"],
					].map(([name, d, e]) => (
						<div
							key={name}
							className="rounded-sm border border-line bg-surface p-5"
						>
							<div className="font-medium">{name}</div>
							<div className="mt-1 text-muted-foreground">
								{d} · <code className="text-xs">{e}</code>
							</div>
						</div>
					))}
				</div>
			</section>
		</Container>
	);
}
