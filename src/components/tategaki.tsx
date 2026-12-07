import { Slot } from "@radix-ui/react-slot";
import type * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Tategaki 縦書き — text set vertically, read top to bottom and right to
 * left, as on a hanging scroll.
 */
export function Tategaki({
	asChild,
	className,
	...props
}: React.ComponentProps<"span"> & { asChild?: boolean }) {
	const Comp = asChild ? Slot : "span";
	return (
		<Comp
			data-slot="tategaki"
			className={cn("tategaki inline-block font-serif", className)}
			{...props}
		/>
	);
}
