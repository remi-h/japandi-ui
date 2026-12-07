import * as TabsPrimitive from "@radix-ui/react-tabs";
import type * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Fusuma 襖 — opaque sliding doors that divide one room into several.
 * Tabs: each panel slides along its track into view.
 */
export function Fusuma({
	className,
	...props
}: React.ComponentProps<typeof TabsPrimitive.Root>) {
	return (
		<TabsPrimitive.Root
			data-slot="fusuma"
			className={cn("flex flex-col gap-4", className)}
			{...props}
		/>
	);
}

/** The track (shikii) the doors run along. */
export function FusumaList({
	className,
	...props
}: React.ComponentProps<typeof TabsPrimitive.List>) {
	return (
		<TabsPrimitive.List
			data-slot="fusuma-list"
			className={cn(
				"inline-flex w-fit max-w-full overflow-x-auto items-stretch gap-[3px] border-y-[3px] border-frame bg-frame",
				className,
			)}
			{...props}
		/>
	);
}

/** A single door, with its recessed pull (hikite). */
export function FusumaTrigger({
	className,
	children,
	...props
}: React.ComponentProps<typeof TabsPrimitive.Trigger>) {
	return (
		<TabsPrimitive.Trigger
			data-slot="fusuma-trigger"
			className={cn(
				"group relative inline-flex shrink-0 sm:min-w-28 cursor-pointer items-center gap-2.5 bg-muted px-4 py-2.5 text-left text-sm tracking-wide text-muted-foreground outline-none transition-colors",
				"hover:bg-surface hover:text-foreground",
				"focus-visible:z-10 focus-visible:ring-2 focus-visible:ring-ring",
				"data-[state=active]:bg-paper data-[state=active]:text-foreground",
				"disabled:pointer-events-none disabled:opacity-50",
				className,
			)}
			{...props}
		>
			<span
				aria-hidden="true"
				className="h-3 w-2 shrink-0 rounded-full border border-frame bg-background shadow-[inset_0_1px_1px_rgb(0_0_0/0.25)] transition-colors group-data-[state=active]:bg-frame"
			/>
			{children}
		</TabsPrimitive.Trigger>
	);
}

export function FusumaPanel({
	className,
	...props
}: React.ComponentProps<typeof TabsPrimitive.Content>) {
	return (
		<TabsPrimitive.Content
			data-slot="fusuma-panel"
			className={cn(
				"outline-none data-[state=active]:animate-slide-panel motion-reduce:animate-none focus-visible:ring-2 focus-visible:ring-ring",
				className,
			)}
			{...props}
		/>
	);
}
