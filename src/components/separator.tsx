import type * as React from "react";

import { cn } from "@/lib/utils";

export type SeparatorProps = React.ComponentProps<"div"> & {
	/** `line` is a hairline seam; `wood` a kumiko bar; `ink` a brush stroke. */
	variant?: "line" | "wood" | "ink";
	orientation?: "horizontal" | "vertical";
	/** Purely visual separators are hidden from assistive technology. */
	decorative?: boolean;
};

export function Separator({
	variant = "line",
	orientation = "horizontal",
	decorative = true,
	className,
	...props
}: SeparatorProps) {
	const vertical = orientation === "vertical";
	return (
		<div
			data-slot="separator"
			data-variant={variant}
			{...(decorative
				? { role: "none" }
				: { role: "separator", "aria-orientation": orientation })}
			className={cn(
				"shrink-0",
				variant === "line" &&
					(vertical ? "w-px self-stretch bg-line" : "h-px w-full bg-line"),
				variant === "wood" &&
					(vertical
						? "w-[3px] self-stretch bg-kumiko"
						: "h-[3px] w-full bg-kumiko"),
				variant === "ink" && "jp-ink-stroke w-full",
				className,
			)}
			{...props}
		/>
	);
}
