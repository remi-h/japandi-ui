import { createFileRoute } from "@tanstack/react-router";
import type * as React from "react";
import { useState } from "react";

import {
	Button,
	Checkbox,
	Container,
	Dialog,
	DialogClose,
	DialogContent,
	DialogDescription,
	DialogFooter,
	DialogHeader,
	DialogTitle,
	DialogTrigger,
	Enso,
	FieldHint,
	Fusuma,
	FusumaList,
	FusumaPanel,
	FusumaTrigger,
	Hanko,
	Input,
	Label,
	Noren,
	NorenFlap,
	NorenGlyph,
	RadioGroup,
	RadioGroupItem,
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
	Separator,
	Shoji,
	Tatami,
	Tategaki,
	Textarea,
	Tokonoma,
} from "@/components";
import { Example, PageIntro, SectionHeading } from "@/site";

export const Route = createFileRoute("/components")({
	head: () => ({ meta: [{ title: "Components — Japandi UI" }] }),
	component: Components,
});

const groups = [
	{
		name: "Architecture",
		items: [
			["shoji", "Shoji"],
			["tatami", "Tatami"],
			["fusuma", "Fusuma"],
			["noren", "Noren"],
			["tokonoma", "Tokonoma"],
		],
	},
	{
		name: "Marks",
		items: [
			["hanko", "Hanko"],
			["enso", "Ensō"],
			["tategaki", "Tategaki"],
			["separator", "Separator"],
		],
	},
	{
		name: "Controls",
		items: [
			["button", "Button"],
			["fields", "Fields"],
			["choices", "Choices"],
			["dialog", "Dialog"],
		],
	},
] as const;

function Components() {
	return (
		<Container size="xl">
			<PageIntro kanji="組" title="Components">
				Each component is named after the part of a room it borrows from, and
				behaves like it: shoji let light through, fusuma slide, noren hang, a
				tokonoma holds one thing. The controls underneath are built on Radix
				primitives, so they are keyboard and screen-reader accessible.
			</PageIntro>

			<div className="grid gap-12 lg:grid-cols-[11rem_1fr] lg:gap-16">
				<nav aria-label="Components" className="hidden lg:block">
					<div className="sticky top-8 space-y-7 text-sm">
						{groups.map((g) => (
							<div key={g.name}>
								<div className="mb-2 text-xs tracking-[0.18em] text-muted-foreground uppercase">
									{g.name}
								</div>
								<ul className="space-y-1.5 border-l border-line">
									{g.items.map(([id, label]) => (
										<li key={id}>
											<a
												href={`#${id}`}
												className="-ml-px block border-l border-transparent pl-3 text-muted-foreground hover:border-foreground hover:text-foreground"
											>
												{label}
											</a>
										</li>
									))}
								</ul>
							</div>
						))}
					</div>
				</nav>

				<div className="min-w-0 space-y-24">
					<ShojiDocs />
					<TatamiDocs />
					<FusumaDocs />
					<NorenDocs />
					<TokonomaDocs />
					<HankoDocs />
					<EnsoDocs />
					<TategakiDocs />
					<SeparatorDocs />
					<ButtonDocs />
					<FieldsDocs />
					<ChoicesDocs />
					<DialogDocs />
				</div>
			</div>
		</Container>
	);
}

function Section({ children }: { children: React.ReactNode }) {
	return <section className="scroll-mt-8">{children}</section>;
}

function Props({ rows }: { rows: [string, string, string][] }) {
	return (
		<div className="mt-6 overflow-x-auto">
			<table className="w-full text-left text-sm">
				<thead className="text-xs tracking-wider text-muted-foreground uppercase">
					<tr className="border-b border-line">
						<th className="py-2 pr-6 font-medium">Prop</th>
						<th className="py-2 pr-6 font-medium">Default</th>
						<th className="py-2 font-medium">Description</th>
					</tr>
				</thead>
				<tbody>
					{rows.map(([prop, def, desc]) => (
						<tr key={prop} className="border-b border-line align-top">
							<td className="py-2.5 pr-6 font-mono text-xs">{prop}</td>
							<td className="py-2.5 pr-6 font-mono text-xs text-muted-foreground">
								{def}
							</td>
							<td className="py-2.5 text-muted-foreground">{desc}</td>
						</tr>
					))}
				</tbody>
			</table>
		</div>
	);
}

/* ------------------------------------------------------------------ */

function ShojiDocs() {
	return (
		<Section>
			<SectionHeading id="shoji" title="Shoji" kanji="障子" reading="shōji">
				Washi paper stretched over a kumiko lattice — the base surface of the
				system, used wherever another library would reach for a card. Turn on{" "}
				<code>lit</code> for warm light glowing through the paper from behind.
			</SectionHeading>
			<Example
				code={`<Shoji pattern="yokoshige" lit className="p-8">
  <h3 className="font-serif text-xl">Tea at four</h3>
  <p>The room faces west. Light arrives late and low.</p>
</Shoji>`}
			>
				<div className="grid gap-6 md:grid-cols-2">
					<Shoji pattern="yokoshige" lit className="p-8">
						<h3 className="font-serif text-xl font-semibold">Tea at four</h3>
						<p className="mt-2 text-muted-foreground">
							The room faces west. Light arrives late and low.
						</p>
					</Shoji>
					<Shoji pattern="none" className="p-8">
						<h3 className="font-serif text-xl font-semibold">Plain paper</h3>
						<p className="mt-2 text-muted-foreground">
							<code>pattern="none"</code> for dense content: the frame stays,
							the lattice goes.
						</p>
					</Shoji>
				</div>
			</Example>
			<Props
				rows={[
					[
						"pattern",
						'"aragumi"',
						"aragumi · masu · yokoshige · tateshige · fukiyose · none",
					],
					["lit", "false", "Warm light behind the paper."],
					["frame", '"thick"', "thick · thin · none — the wooden frame."],
					["latticeOpacity", "0.7", "Lattice strength from 0 to 1."],
				]}
			/>
		</Section>
	);
}

function TatamiDocs() {
	return (
		<Section>
			<SectionHeading id="tatami" title="Tatami" kanji="畳" reading="tatami">
				A layout measured in mats. Each child is laid on its own mat in the
				order of the room plan; mats keep their true 1 : 2 proportion, and seams
				always meet in a T. Rooms of 2, 3, 4½, 6 and 8 mats are available, and
				fold into a single column on narrow screens.
			</SectionHeading>
			<Example
				code={`<Tatami jo={4.5}>
  <Stat label="Guests" value="5" />
  <Stat label="Tea" value="Matcha" />
  <Stat label="Season" value="Winter" />
  <Stat label="Scroll" value="一期一会" />
  <Enso value={60} />
</Tatami>`}
			>
				<div className="mx-auto max-w-xl">
					<Tatami jo={4.5}>
						<MatStat label="Guests" value="5" />
						<MatStat label="Tea" value="Matcha" />
						<MatStat label="Season" value="Winter" />
						<MatStat label="Scroll" value="一期一会" />
						<div className="grid h-full place-items-center">
							<Enso value={60} size={44} label="Preparation" />
						</div>
					</Tatami>
				</div>
			</Example>
			<Props
				rows={[
					["jo", "4.5", "Room size in mats: 2 · 3 · 4.5 · 6 · 8."],
					[
						"fit",
						'"proportion"',
						"proportion keeps true shape; content lets mats grow.",
					],
					[
						"collapse",
						"true",
						"Fold to one column below 34rem. Turn off for diagrams.",
					],
				]}
			/>
		</Section>
	);
}

function MatStat({ label, value }: { label: string; value: string }) {
	return (
		<div className="flex h-full flex-col justify-center">
			<div className="text-xs tracking-[0.15em] text-foreground/70 uppercase">
				{label}
			</div>
			<div className="font-serif text-xl font-semibold">{value}</div>
		</div>
	);
}

function FusumaDocs() {
	return (
		<Section>
			<SectionHeading id="fusuma" title="Fusuma" kanji="襖" reading="fusuma">
				Opaque sliding doors that divide one room into several — tabs. Doors run
				along a wooden track, each with a recessed pull (<em>hikite</em>) that
				darkens when it is open. Panels slide into view rather than appear.
			</SectionHeading>
			<Example
				code={`<Fusuma defaultValue="morning">
  <FusumaList>
    <FusumaTrigger value="morning">Morning</FusumaTrigger>
    <FusumaTrigger value="noon">Noon</FusumaTrigger>
    <FusumaTrigger value="evening">Evening</FusumaTrigger>
  </FusumaList>
  <FusumaPanel value="morning">…</FusumaPanel>
</Fusuma>`}
			>
				<Fusuma defaultValue="morning">
					<FusumaList>
						<FusumaTrigger value="morning">Morning</FusumaTrigger>
						<FusumaTrigger value="noon">Noon</FusumaTrigger>
						<FusumaTrigger value="evening">Evening</FusumaTrigger>
					</FusumaList>
					<FusumaPanel value="morning">
						<p className="max-w-md leading-relaxed text-muted-foreground">
							Shutters open. Cold, blue light through the east shoji; the tatami
							is still cool underfoot.
						</p>
					</FusumaPanel>
					<FusumaPanel value="noon">
						<p className="max-w-md leading-relaxed text-muted-foreground">
							The deep eaves keep the high sun off the floor. The room is at its
							most even.
						</p>
					</FusumaPanel>
					<FusumaPanel value="evening">
						<p className="max-w-md leading-relaxed text-muted-foreground">
							Lamps are lit inside, and from the garden the paper screens begin
							to glow.
						</p>
					</FusumaPanel>
				</Fusuma>
			</Example>
		</Section>
	);
}

function NorenDocs() {
	const [active, setActive] = useState("shop");
	const flaps = [
		["shop", "店", "Shop"],
		["menu", "品", "Menu"],
		["visit", "訪", "Visit"],
	] as const;
	return (
		<Section>
			<SectionHeading id="noren" title="Noren" kanji="暖簾" reading="noren">
				Split fabric curtains hung across a doorway, signalling a shop is open —
				primary navigation. Flaps sway as you pass, and the current page hangs
				longer. Use <code>asChild</code> to render your router's link.
			</SectionHeading>
			<Example
				code={`<Noren aria-label="Main">
  <NorenFlap href="/shop" active>
    <NorenGlyph>店</NorenGlyph>Shop
  </NorenFlap>
  <NorenFlap asChild>
    <Link to="/menu"><NorenGlyph>品</NorenGlyph>Menu</Link>
  </NorenFlap>
</Noren>`}
				className="flex justify-center pt-0 sm:pt-0"
			>
				<Noren aria-label="Example" className="mt-6">
					{flaps.map(([id, glyph, label]) => (
						<NorenFlap
							key={id}
							href="#noren"
							active={active === id}
							onClick={(e) => {
								e.preventDefault();
								setActive(id);
							}}
						>
							<NorenGlyph>{glyph}</NorenGlyph>
							{label}
						</NorenFlap>
					))}
				</Noren>
			</Example>
		</Section>
	);
}

function TokonomaDocs() {
	return (
		<Section>
			<SectionHeading
				id="tokonoma"
				title="Tokonoma"
				kanji="床の間"
				reading="tokonoma"
			>
				The recessed alcove where a single scroll or flower is displayed. Use it
				once per page, for the one thing that deserves attention.
			</SectionHeading>
			<Example
				code={`<Tokonoma pillar="right">
  <Tategaki className="text-3xl">一期一会</Tategaki>
</Tokonoma>`}
			>
				<Tokonoma pillar="right" className="mx-auto max-w-lg">
					<div className="flex items-center gap-6">
						<Tategaki className="text-3xl tracking-[0.35em]">一期一会</Tategaki>
						<div className="max-w-[12rem] text-left text-sm leading-relaxed text-muted-foreground">
							<em>Ichi-go ichi-e</em> — “one time, one meeting.” Treat this
							gathering as if it will not come again.
						</div>
					</div>
				</Tokonoma>
			</Example>
			<Props
				rows={[["pillar", '"left"', "Which side the alcove post stands on."]]}
			/>
		</Section>
	);
}

function HankoDocs() {
	return (
		<Section>
			<SectionHeading id="hanko" title="Hanko" kanji="判子" reading="hanko">
				A seal pressed in ink — a badge for status and approval. The ink texture
				is never perfectly even, and <code>tilt</code> presses it slightly
				off-true, as a hand would.
			</SectionHeading>
			<Example
				code={`<Hanko>承認</Hanko>
<Hanko variant="solid">済</Hanko>
<Hanko tone="ai" shape="round" tilt>新</Hanko>
<Hanko tone="ink">Draft</Hanko>`}
			>
				<div className="flex flex-wrap items-center gap-4">
					<Hanko>承認</Hanko>
					<Hanko variant="solid">済</Hanko>
					<Hanko tone="ai" shape="round" tilt>
						新
					</Hanko>
					<Hanko tone="ink">Draft</Hanko>
					<Hanko tone="ai">In review</Hanko>
					<Hanko variant="solid" tone="ink" tilt>
						Shipped
					</Hanko>
				</div>
			</Example>
			<Props
				rows={[
					["tone", '"seal"', "seal (vermilion) · ink (sumi) · ai (indigo)"],
					["variant", '"outline"', "outline · solid"],
					["shape", '"square"', "square · round"],
					["tilt", "false", "Rotate a few degrees off-true."],
				]}
			/>
		</Section>
	);
}

function EnsoDocs() {
	const [value, setValue] = useState(45);
	return (
		<Section>
			<SectionHeading id="enso" title="Ensō" kanji="円相" reading="ensō">
				A circle drawn in one breath of the brush — progress and loading. The
				stroke is drawn as work completes and is always left slightly open.
				Without a <code>value</code> it draws and fades in a loop.
			</SectionHeading>
			<Example
				code={`<Enso value={${value}} />\n<Enso /> {/* indeterminate */}`}
			>
				<div className="flex flex-wrap items-center gap-10">
					<Enso value={value} size={88} label="Upload" />
					<Enso size={56} label="Loading" />
					<div className="flex items-center gap-3">
						<Button
							size="sm"
							variant="paper"
							onClick={() => setValue((v) => Math.max(0, v - 15))}
						>
							Less
						</Button>
						<span className="w-10 text-center font-mono text-sm">{value}%</span>
						<Button
							size="sm"
							variant="paper"
							onClick={() => setValue((v) => Math.min(100, v + 15))}
						>
							More
						</Button>
					</div>
				</div>
			</Example>
		</Section>
	);
}

function TategakiDocs() {
	return (
		<Section>
			<SectionHeading
				id="tategaki"
				title="Tategaki"
				kanji="縦書き"
				reading="tategaki"
			>
				Text set vertically, read top to bottom and right to left, as on a
				hanging scroll. Best kept for short labels and titles.
			</SectionHeading>
			<Example code={`<Tategaki className="text-4xl">静寂</Tategaki>`}>
				<div className="flex items-start gap-8">
					<Tategaki className="text-4xl tracking-[0.3em]">静寂</Tategaki>
					<Tategaki className="text-sm tracking-[0.2em] text-muted-foreground">
						せいじゃく
					</Tategaki>
					<p className="max-w-xs text-sm leading-relaxed text-muted-foreground">
						<em>Seijaku</em> — stillness, quiet. Latin text can be set
						vertically too, but reads best kept short.
					</p>
				</div>
			</Example>
		</Section>
	);
}

function SeparatorDocs() {
	return (
		<Section>
			<SectionHeading
				id="separator"
				title="Separator"
				kanji="区切り"
				reading="kugiri"
			>
				Three ways to divide: a hairline seam between mats, a wooden kumiko bar,
				or a single tapered stroke of ink.
			</SectionHeading>
			<Example
				code={`<Separator />
<Separator variant="wood" />
<Separator variant="ink" />`}
			>
				<div className="space-y-8">
					<Separator />
					<Separator variant="wood" />
					<Separator variant="ink" />
				</div>
			</Example>
		</Section>
	);
}

function ButtonDocs() {
	return (
		<Section>
			<SectionHeading id="button" title="Button" kanji="釦" reading="botan">
				Square-shouldered, with a little letter-spacing. <code>sumi</code> ink
				is the primary action; <code>paper</code> is a framed door;{" "}
				<code>ai</code> is indigo for emphasis; <code>bengara</code> red-oxide
				is for what cannot be undone.
			</SectionHeading>
			<Example
				code={`<Button>Sumi</Button>
<Button variant="paper">Paper</Button>
<Button variant="ai">Ai</Button>
<Button variant="ghost">Ghost</Button>
<Button variant="bengara">Bengara</Button>
<Button asChild><Link to="/">As link</Link></Button>`}
			>
				<div className="flex flex-wrap items-center gap-3">
					<Button>Sumi</Button>
					<Button variant="paper">Paper</Button>
					<Button variant="ai">Ai</Button>
					<Button variant="ghost">Ghost</Button>
					<Button variant="bengara">Bengara</Button>
					<Button disabled>Disabled</Button>
				</div>
				<div className="mt-6 flex flex-wrap items-center gap-3">
					<Button size="sm" variant="paper">
						Small
					</Button>
					<Button size="md" variant="paper">
						Medium
					</Button>
					<Button size="lg" variant="paper">
						Large
					</Button>
				</div>
			</Example>
		</Section>
	);
}

function FieldsDocs() {
	return (
		<Section>
			<SectionHeading id="fields" title="Fields" kanji="記入" reading="kinyū">
				Inputs sit on undyed <em>kinari</em> cloth inside a faint wooden edge.
				Focus darkens the edge to ink.
			</SectionHeading>
			<Example
				code={`<Label htmlFor="name">Name</Label>
<Input id="name" placeholder="Sen no Rikyū" />

<Select>
  <SelectTrigger><SelectValue placeholder="Choose a room" /></SelectTrigger>
  <SelectContent>
    <SelectItem value="4.5">Four and a half mats</SelectItem>
  </SelectContent>
</Select>`}
			>
				<div className="grid max-w-2xl gap-6 sm:grid-cols-2">
					<div className="grid gap-2">
						<Label htmlFor="ex-name">Name</Label>
						<Input id="ex-name" placeholder="Sen no Rikyū" />
					</div>
					<div className="grid gap-2">
						<Label htmlFor="ex-room">Room</Label>
						<Select>
							<SelectTrigger id="ex-room">
								<SelectValue placeholder="Choose a room" />
							</SelectTrigger>
							<SelectContent>
								<SelectItem value="3">Three mats</SelectItem>
								<SelectItem value="4.5">Four and a half mats</SelectItem>
								<SelectItem value="6">Six mats</SelectItem>
								<SelectItem value="8">Eight mats</SelectItem>
							</SelectContent>
						</Select>
					</div>
					<div className="grid gap-2 sm:col-span-2">
						<Label htmlFor="ex-note">A note for the host</Label>
						<Textarea id="ex-note" placeholder="Arriving by the garden gate." />
						<FieldHint>Kept short, as a note on folded paper.</FieldHint>
					</div>
					<div className="grid gap-2">
						<Label htmlFor="ex-invalid">Guests</Label>
						<Input id="ex-invalid" defaultValue="twelve" aria-invalid />
						<FieldHint className="text-destructive">
							A tea room seats five at most.
						</FieldHint>
					</div>
				</div>
			</Example>
		</Section>
	);
}

function ChoicesDocs() {
	return (
		<Section>
			<SectionHeading
				id="choices"
				title="Choices"
				kanji="選択"
				reading="sentaku"
			>
				A checkbox ticked with a single brushed stroke; a radio marked with a
				dot of seal ink.
			</SectionHeading>
			<Example
				code={`<Checkbox id="sweets" defaultChecked />
<Label htmlFor="sweets">Serve wagashi</Label>

<RadioGroup defaultValue="usucha">
  <RadioGroupItem value="usucha" id="usucha" />
  <RadioGroupItem value="koicha" id="koicha" />
</RadioGroup>`}
			>
				<div className="flex flex-wrap gap-16">
					<div className="space-y-3">
						<Label>
							<Checkbox defaultChecked /> Serve wagashi
						</Label>
						<Label>
							<Checkbox /> Light the brazier
						</Label>
						<Label className="opacity-50">
							<Checkbox disabled /> Open the garden gate
						</Label>
					</div>
					<RadioGroup defaultValue="usucha" aria-label="Tea">
						<Label>
							<RadioGroupItem value="usucha" /> Usucha — thin tea
						</Label>
						<Label>
							<RadioGroupItem value="koicha" /> Koicha — thick tea
						</Label>
					</RadioGroup>
				</div>
			</Example>
		</Section>
	);
}

function DialogDocs() {
	return (
		<Section>
			<SectionHeading id="dialog" title="Dialog" kanji="対話" reading="taiwa">
				A dialog arrives the way a shoji does: sliding sideways along its track
				and settling, never scaling up out of nowhere. It is a shoji panel
				inside, so it takes a <code>pattern</code> too.
			</SectionHeading>
			<Example
				code={`<Dialog>
  <DialogTrigger asChild><Button>Leave the room</Button></DialogTrigger>
  <DialogContent>
    <DialogHeader>
      <DialogTitle>Leave the tea room?</DialogTitle>
      <DialogDescription>…</DialogDescription>
    </DialogHeader>
    <DialogFooter>…</DialogFooter>
  </DialogContent>
</Dialog>`}
			>
				<div className="flex flex-wrap gap-3">
					<Dialog>
						<DialogTrigger asChild>
							<Button>Leave the room</Button>
						</DialogTrigger>
						<DialogContent>
							<DialogHeader>
								<DialogTitle>Leave the tea room?</DialogTitle>
								<DialogDescription>
									The kettle is still on the brazier. Your place on the mat will
									be kept until the next sweet is served.
								</DialogDescription>
							</DialogHeader>
							<DialogFooter>
								<DialogClose asChild>
									<Button variant="paper">Stay</Button>
								</DialogClose>
								<DialogClose asChild>
									<Button>Leave quietly</Button>
								</DialogClose>
							</DialogFooter>
						</DialogContent>
					</Dialog>
					<Dialog>
						<DialogTrigger asChild>
							<Button variant="paper">With lattice</Button>
						</DialogTrigger>
						<DialogContent pattern="masu">
							<DialogHeader>
								<DialogTitle>Masugumi</DialogTitle>
								<DialogDescription>
									The same dialog, with a square kumiko lattice behind the
									paper.
								</DialogDescription>
							</DialogHeader>
							<DialogFooter>
								<DialogClose asChild>
									<Button>Close</Button>
								</DialogClose>
							</DialogFooter>
						</DialogContent>
					</Dialog>
				</div>
			</Example>
		</Section>
	);
}
