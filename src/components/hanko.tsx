import type * as React from "react";

import { cn } from "@/lib/utils";

export type HankoProps = React.ComponentProps<"span"> & {
	/** `seal` is vermilion shu ink; `ink` is sumi; `ai` is indigo. */
	tone?: "seal" | "ink" | "ai";
	/** `outline` is a carved border; `solid` is a filled stamp. */
	variant?: "outline" | "solid";
	shape?: "square" | "round";
	/** Pressed slightly off-true, as a hand would. */
	tilt?: boolean;
};

/**
 * Hanko 判子 — a personal seal pressed in ink. A badge for status, labels
 * and marks of approval.
 */
export function Hanko({
	tone = "seal",
	variant = "outline",
	shape = "square",
	tilt = false,
	className,
	...props
}: HankoProps) {
	return (
		<span
			data-slot="hanko"
			data-tone={tone}
			data-variant={variant}
			data-shape={shape}
			data-tilt={tilt}
			className={cn("jp-hanko", className)}
			{...props}
		/>
	);
}
