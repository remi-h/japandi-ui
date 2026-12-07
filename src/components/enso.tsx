import type * as React from "react";
import { useId } from "react";

import { cn } from "@/lib/utils";

export type EnsoProps = Omit<React.ComponentProps<"svg">, "children"> & {
	/** 0–100. Leave undefined for an indeterminate, breathing stroke. */
	value?: number;
	/** Rendered size in pixels. */
	size?: number;
	/** Accessible name for the progress indicator. */
	label?: string;
};

const RADIUS = 40;
const WEIGHT = 11;
// Even a complete ensō is left slightly open.
const SWEEP = 0.94;
const START = (-110 * Math.PI) / 180;

/**
 * The outline of one brush stroke around the circle, `progress` (0–1) of the
 * way. Width swells as the brush lands and thins as it lifts, measured along
 * the whole circle, so partial progress shows the heavy beginning.
 */
export function ensoPath(progress: number) {
	const p = Math.max(0, Math.min(1, progress));
	if (p === 0) return "";
	const steps = Math.max(8, Math.round(140 * p));
	const outer: string[] = [];
	const inner: string[] = [];
	for (let i = 0; i <= steps; i++) {
		const u = (i / steps) * p; // position along the full stroke
		const a = START + u * SWEEP * Math.PI * 2;
		const landing = Math.sin((Math.min(u / 0.1, 1) * Math.PI) / 2);
		const lift = 1 - 0.78 * u ** 1.5;
		const w = WEIGHT * (0.45 + 0.55 * landing) * lift;
		const r = RADIUS + 1.1 * Math.sin(u * 9); // the hand is never a compass
		const cos = Math.cos(a);
		const sin = Math.sin(a);
		outer.push(
			`${(50 + (r + w / 2) * cos).toFixed(2)} ${(50 + (r + w / 2) * sin).toFixed(2)}`,
		);
		inner.push(
			`${(50 + (r - w / 2) * cos).toFixed(2)} ${(50 + (r - w / 2) * sin).toFixed(2)}`,
		);
	}
	return `M${outer.join("L")}L${inner.reverse().join("L")}Z`;
}

/**
 * Ensō 円相 — a circle drawn in one breath of the brush. Progress and
 * loading: the stroke is drawn as work completes, and is never quite closed.
 */
export function Enso({
	value,
	size = 48,
	label = "Progress",
	className,
	...props
}: EnsoProps) {
	const id = useId().replace(/:/g, "");
	const indeterminate = value === undefined;
	const clamped = Math.max(0, Math.min(100, value ?? 0));

	return (
		<svg
			role="progressbar"
			aria-label={label}
			aria-valuemin={0}
			aria-valuemax={100}
			aria-valuenow={indeterminate ? undefined : clamped}
			viewBox="0 0 100 100"
			width={size}
			height={size}
			data-slot="enso"
			className={cn("overflow-visible text-foreground", className)}
			{...props}
		>
			<defs>
				<filter id={`enso-${id}`} x="-10%" y="-10%" width="120%" height="120%">
					<feTurbulence
						type="fractalNoise"
						baseFrequency="0.8"
						numOctaves="2"
						seed="4"
					/>
					<feDisplacementMap in="SourceGraphic" scale="2.2" />
				</filter>
			</defs>
			<g
				filter={`url(#enso-${id})`}
				style={
					indeterminate
						? {
								transformOrigin: "50px 50px",
								animation: "jp-enso-turn 2.4s var(--ease-door) infinite",
							}
						: undefined
				}
			>
				<path
					d={ensoPath(indeterminate ? 1 : clamped / 100)}
					fill="currentColor"
				/>
			</g>
		</svg>
	);
}
