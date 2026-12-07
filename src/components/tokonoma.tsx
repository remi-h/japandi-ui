import type * as React from "react";

import { cn } from "@/lib/utils";

export type TokonomaProps = React.ComponentProps<"section"> & {
	/** Which side the tokobashira (alcove post) stands on. */
	pillar?: "left" | "right";
};

/**
 * Tokonoma 床の間 — the recessed alcove where a single scroll or flower is
 * displayed. Use it for the one thing on a page that deserves attention.
 */
export function Tokonoma({
	pillar = "left",
	className,
	children,
	...props
}: TokonomaProps) {
	return (
		<section
			data-slot="tokonoma"
			data-pillar={pillar}
			className={cn("jp-tokonoma", className)}
			{...props}
		>
			<div aria-hidden="true" className="jp-tokonoma-pillar" />
			<div className="jp-tokonoma-alcove">{children}</div>
			<div aria-hidden="true" className="jp-tokonoma-floor" />
		</section>
	);
}
