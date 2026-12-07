import * as LabelPrimitive from "@radix-ui/react-label";
import type * as React from "react";

import { cn } from "@/lib/utils";

export function Label({
	className,
	...props
}: React.ComponentProps<typeof LabelPrimitive.Root>) {
	return (
		<LabelPrimitive.Root
			data-slot="label"
			className={cn(
				"flex select-none items-center gap-2 text-sm font-medium leading-none tracking-wide",
				"peer-disabled:cursor-not-allowed peer-disabled:opacity-50",
				className,
			)}
			{...props}
		/>
	);
}

/** A quiet line of guidance under a field. */
export function FieldHint({ className, ...props }: React.ComponentProps<"p">) {
	return (
		<p
			data-slot="field-hint"
			className={cn("text-xs text-muted-foreground", className)}
			{...props}
		/>
	);
}
