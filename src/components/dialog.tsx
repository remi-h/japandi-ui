import * as DialogPrimitive from "@radix-ui/react-dialog";
import type * as React from "react";

import { cn } from "@/lib/utils";
import { Shoji, type ShojiPattern } from "./shoji";

export const Dialog = DialogPrimitive.Root;
export const DialogTrigger = DialogPrimitive.Trigger;
export const DialogClose = DialogPrimitive.Close;
export const DialogPortal = DialogPrimitive.Portal;

export function DialogOverlay({
	className,
	...props
}: React.ComponentProps<typeof DialogPrimitive.Overlay>) {
	return (
		<DialogPrimitive.Overlay
			data-slot="dialog-overlay"
			className={cn(
				"fixed inset-0 z-50 bg-[rgb(20_18_15/0.45)]",
				"data-[state=open]:animate-fade-in data-[state=closed]:animate-fade-out",
				className,
			)}
			{...props}
		/>
	);
}

/**
 * A dialog arrives the way a shoji door does: sliding along its track rather
 * than popping into place.
 */
export function DialogContent({
	className,
	children,
	pattern = "none",
	showClose = true,
	...props
}: React.ComponentProps<typeof DialogPrimitive.Content> & {
	pattern?: ShojiPattern;
	showClose?: boolean;
}) {
	return (
		<DialogPortal>
			<DialogOverlay />
			<DialogPrimitive.Content
				data-slot="dialog-content"
				className={cn(
					"fixed top-1/2 left-1/2 z-50 w-[calc(100%-2rem)] max-w-lg [transform:translate(-50%,-50%)] outline-none",
					"data-[state=open]:animate-door-open data-[state=closed]:animate-door-close motion-reduce:animate-none",
					className,
				)}
				{...props}
			>
				<Shoji
					pattern={pattern}
					latticeOpacity={0.35}
					className="grid gap-5 p-6 sm:p-8"
				>
					{children}
					{showClose && (
						<DialogPrimitive.Close
							className="absolute top-3 right-3 grid size-8 cursor-pointer place-items-center rounded-sm text-muted-foreground outline-none transition-colors hover:bg-muted hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
							aria-label="Close"
						>
							<svg
								viewBox="0 0 16 16"
								className="size-4"
								fill="none"
								aria-hidden="true"
							>
								<path
									d="m4 4 8 8M12 4l-8 8"
									stroke="currentColor"
									strokeWidth="1.5"
									strokeLinecap="round"
								/>
							</svg>
						</DialogPrimitive.Close>
					)}
				</Shoji>
			</DialogPrimitive.Content>
		</DialogPortal>
	);
}

export function DialogHeader({
	className,
	...props
}: React.ComponentProps<"div">) {
	return (
		<div
			data-slot="dialog-header"
			className={cn("grid gap-2 pr-6", className)}
			{...props}
		/>
	);
}

export function DialogFooter({
	className,
	...props
}: React.ComponentProps<"div">) {
	return (
		<div
			data-slot="dialog-footer"
			className={cn(
				"flex flex-col-reverse gap-2 sm:flex-row sm:justify-end",
				className,
			)}
			{...props}
		/>
	);
}

export function DialogTitle({
	className,
	...props
}: React.ComponentProps<typeof DialogPrimitive.Title>) {
	return (
		<DialogPrimitive.Title
			data-slot="dialog-title"
			className={cn(
				"font-serif text-xl font-semibold tracking-wide",
				className,
			)}
			{...props}
		/>
	);
}

export function DialogDescription({
	className,
	...props
}: React.ComponentProps<typeof DialogPrimitive.Description>) {
	return (
		<DialogPrimitive.Description
			data-slot="dialog-description"
			className={cn("text-sm leading-relaxed text-muted-foreground", className)}
			{...props}
		/>
	);
}
