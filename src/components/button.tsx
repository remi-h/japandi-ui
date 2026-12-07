import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import type * as React from "react";

import { cn } from "@/lib/utils";

export const buttonVariants = cva(
	[
		"inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-sm",
		"text-sm font-medium tracking-[0.04em] transition-[background-color,color,border-color,transform] duration-200",
		"outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
		"active:translate-y-px disabled:pointer-events-none disabled:opacity-45",
		"[&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
	],
	{
		variants: {
			variant: {
				/** Sumi ink on paper — the primary action. */
				sumi: "bg-primary text-primary-foreground hover:bg-primary/85",
				/** A plain paper door in a wooden frame. */
				paper:
					"border border-frame/60 bg-surface text-foreground hover:border-frame hover:bg-paper",
				/** Indigo, as dyed on noren. */
				ai: "bg-accent text-accent-foreground hover:bg-accent/85",
				/** No surface until touched. */
				ghost: "text-foreground hover:bg-muted",
				/** Bengara red-oxide — for actions that cannot be undone. */
				bengara:
					"bg-destructive text-destructive-foreground hover:bg-destructive/85",
			},
			size: {
				sm: "h-8 px-3 text-xs",
				md: "h-10 px-5",
				lg: "h-12 px-7 text-base",
				icon: "size-10",
			},
		},
		defaultVariants: {
			variant: "sumi",
			size: "md",
		},
	},
);

export type ButtonProps = React.ComponentProps<"button"> &
	VariantProps<typeof buttonVariants> & {
		/** Render the child element (e.g. your router's Link) as the button. */
		asChild?: boolean;
	};

export function Button({
	className,
	variant,
	size,
	asChild = false,
	...props
}: ButtonProps) {
	const Comp = asChild ? Slot : "button";
	return (
		<Comp
			data-slot="button"
			className={cn(buttonVariants({ variant, size }), className)}
			{...props}
		/>
	);
}
