import { Slot } from "@radix-ui/react-slot";
import type * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Noren 暖簾 — split fabric curtains hung across a doorway. Primary
 * navigation: each flap is a link, and the current one hangs longer.
 */
export function Noren({ className, ...props }: React.ComponentProps<"nav">) {
	return (
		<nav data-slot="noren" className={cn("jp-noren", className)} {...props} />
	);
}

export type NorenFlapProps = React.ComponentProps<"a"> & {
	/** Render your router's link component instead of an `<a>`. */
	asChild?: boolean;
	/** Marks the flap for the current page (sets `aria-current`). */
	active?: boolean;
};

export function NorenFlap({
	asChild,
	active,
	className,
	...props
}: NorenFlapProps) {
	const Comp = asChild ? Slot : "a";
	return (
		<Comp
			data-slot="noren-flap"
			data-active={active || undefined}
			aria-current={active ? "page" : undefined}
			className={cn("jp-noren-flap", className)}
			{...props}
		/>
	);
}

/** A single character dyed onto the flap, above its label. */
export function NorenGlyph({
	className,
	...props
}: React.ComponentProps<"span">) {
	return (
		<span
			aria-hidden="true"
			className={cn("jp-noren-glyph", className)}
			{...props}
		/>
	);
}
