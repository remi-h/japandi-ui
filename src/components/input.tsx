import type * as React from "react";

import { cn } from "@/lib/utils";

const field = [
	"w-full min-w-0 rounded-sm border border-frame/40 bg-surface px-3 text-base text-foreground md:text-sm",
	"placeholder:text-muted-foreground/80 transition-[border-color,box-shadow] outline-none",
	"hover:border-frame/70 focus-visible:border-foreground focus-visible:ring-2 focus-visible:ring-ring/30",
	"aria-invalid:border-destructive aria-invalid:ring-destructive/25",
	"disabled:cursor-not-allowed disabled:opacity-50",
];

export function Input({
	className,
	type,
	...props
}: React.ComponentProps<"input">) {
	return (
		<input
			type={type}
			data-slot="input"
			className={cn(field, "h-10", className)}
			{...props}
		/>
	);
}

export function Textarea({
	className,
	...props
}: React.ComponentProps<"textarea">) {
	return (
		<textarea
			data-slot="textarea"
			className={cn(field, "min-h-24 py-2.5 leading-relaxed", className)}
			{...props}
		/>
	);
}
