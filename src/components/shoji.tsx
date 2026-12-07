import type * as React from "react";

import { cn } from "@/lib/utils";

export type ShojiPattern =
	| "aragumi"
	| "masu"
	| "yokoshige"
	| "tateshige"
	| "fukiyose"
	| "none";

export type ShojiProps = React.ComponentProps<"div"> & {
	/**
	 * The kumiko lattice behind the paper.
	 * - `aragumi` 荒組 — the everyday coarse grid
	 * - `masu` 桝組 — square cells
	 * - `yokoshige` 横繁 — dense horizontal bars
	 * - `tateshige` 縦繁 — dense vertical bars
	 * - `fukiyose` 吹寄せ — vertical bars gathered in pairs
	 * - `none` — plain paper in a frame
	 */
	pattern?: ShojiPattern;
	/** Warm light glowing through the paper from behind. */
	lit?: boolean;
	/** Weight of the wooden frame. */
	frame?: "thick" | "thin" | "none";
	/** Lattice strength, 0–1. Lower it when text sits on the paper. */
	latticeOpacity?: number;
};

/**
 * Shoji 障子 — washi paper stretched over a wooden lattice. The base surface
 * of the system: use it wherever another library would use a card.
 */
export function Shoji({
	pattern = "aragumi",
	lit = false,
	frame = "thick",
	latticeOpacity,
	className,
	style,
	...props
}: ShojiProps) {
	return (
		<div
			data-slot="shoji"
			data-pattern={pattern}
			data-lit={lit}
			data-frame={frame}
			className={cn("jp-shoji", className)}
			style={
				latticeOpacity === undefined
					? style
					: ({
							"--jp-lattice-opacity": latticeOpacity,
							...style,
						} as React.CSSProperties)
			}
			{...props}
		/>
	);
}
