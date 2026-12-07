import { Link, useLocation } from "@tanstack/react-router";

import { Container, Noren, NorenFlap, NorenGlyph } from "@/components";
import { LogoMark } from "./logo";
import { ThemeToggle } from "./theme-toggle";

const nav = [
	{ to: "/foundations", label: "Foundations", glyph: "礎" },
	{ to: "/components", label: "Components", glyph: "組" },
	{ to: "/about", label: "About", glyph: "記" },
] as const;

export function SiteHeader() {
	const { pathname } = useLocation();

	return (
		<header className="border-b border-line">
			<Container
				size="xl"
				className="flex h-[4.75rem] items-start justify-between gap-4"
			>
				<Link
					to="/"
					className="mt-5 flex items-center gap-3 rounded-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
				>
					<LogoMark />
					<span className="hidden font-serif text-lg font-semibold tracking-wide sm:inline">
						Japandi UI
					</span>
				</Link>
				<div className="flex items-start gap-2 sm:gap-4">
					<Noren aria-label="Main">
						{nav.map((item) => (
							<NorenFlap
								key={item.to}
								asChild
								active={pathname.startsWith(item.to)}
								className="min-w-0 px-2.5 sm:min-w-[5.5rem] sm:px-3.5"
							>
								<Link to={item.to}>
									<NorenGlyph>{item.glyph}</NorenGlyph>
									<span className="text-[0.6875rem] sm:text-xs">
										{item.label}
									</span>
								</Link>
							</NorenFlap>
						))}
					</Noren>
					<div className="mt-4">
						<ThemeToggle />
					</div>
				</div>
			</Container>
		</header>
	);
}

export function SiteFooter() {
	return (
		<footer className="mt-24 border-t border-line">
			<Container
				size="xl"
				className="flex flex-col gap-3 py-10 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between"
			>
				<div className="flex items-center gap-3">
					<LogoMark className="size-5" />
					<span>Japandi UI — a design system built like a room.</span>
				</div>
				<div className="flex gap-5">
					<a
						className="underline-offset-4 hover:text-foreground hover:underline"
						href="https://github.com/remi-h/japandi-ui"
					>
						GitHub
					</a>
					<Link
						className="underline-offset-4 hover:text-foreground hover:underline"
						to="/about"
					>
						About
					</Link>
				</div>
			</Container>
		</footer>
	);
}
