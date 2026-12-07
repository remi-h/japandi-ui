import {
	createRootRoute,
	HeadContent,
	Outlet,
	Scripts,
} from "@tanstack/react-router";
import type * as React from "react";

import { SiteFooter, SiteHeader, themeScript } from "@/site";
import appCss from "../styles.css?url";

const description =
	"A React design system drawn from Japanese architecture: shoji screens, tatami rooms, sliding fusuma, noren curtains and the space between them.";

export const Route = createRootRoute({
	head: () => ({
		meta: [
			{ charSet: "utf-8" },
			{ name: "viewport", content: "width=device-width, initial-scale=1" },
			{ title: "Japandi UI — a design system built like a room" },
			{ name: "description", content: description },
			{ property: "og:title", content: "Japandi UI" },
			{ property: "og:description", content: description },
			{ property: "og:type", content: "website" },
			{ name: "theme-color", content: "#f4efe4" },
		],
		links: [
			{ rel: "stylesheet", href: appCss },
			{ rel: "icon", href: "/favicon.svg", type: "image/svg+xml" },
			{ rel: "manifest", href: "/manifest.json" },
		],
	}),
	component: () => <Outlet />,
	shellComponent: RootDocument,
});

function RootDocument({ children }: { children: React.ReactNode }) {
	return (
		<html lang="en" suppressHydrationWarning>
			<head>
				{/* biome-ignore lint/security/noDangerouslySetInnerHtml: static theme bootstrap */}
				<script dangerouslySetInnerHTML={{ __html: themeScript }} />
				<HeadContent />
			</head>
			<body className="flex min-h-dvh flex-col">
				<a
					href="#main"
					className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-sm focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground"
				>
					Skip to content
				</a>
				<SiteHeader />
				<main id="main" className="flex-1">
					{children}
				</main>
				<SiteFooter />
				<Scripts />
			</body>
		</html>
	);
}
