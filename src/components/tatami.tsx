import * as React from "react";

import { cn } from "@/lib/utils";
import { matOrientation, type TatamiSize, tatamiPlans } from "./tatami-layouts";

export type TatamiProps = React.ComponentProps<"div"> & {
	/** Room size in jō (mats): 2, 3, 4.5, 6 or 8. */
	jo?: TatamiSize;
	/**
	 * `proportion` keeps the true shape of the room (each mat is exactly 2:1).
	 * `content` lets mats grow with what is placed on them.
	 */
	fit?: "proportion" | "content";
	/**
	 * Fold the room into a single column of mats when it is narrower than
	 * 34rem. Turn off for small diagrams. Default `true`.
	 */
	collapse?: boolean;
};

/**
 * Tatami 畳 — a layout measured in mats. Each child is laid on its own mat
 * (children beyond the room's mat count are not rendered),
 * following the auspicious arrangement (shūgijiki) in which four corners
 * never meet. The room folds into a single column of mats on narrow screens.
 */
export function Tatami({
	jo = 4.5,
	fit = "proportion",
	collapse = true,
	className,
	children,
	style,
	...props
}: TatamiProps) {
	const plan = tatamiPlans[jo];
	const items = React.Children.toArray(children);

	return (
		<div
			data-slot="tatami"
			data-jo={jo}
			data-fit={fit}
			data-collapse={collapse}
			className={cn("jp-tatami", className)}
			style={style}
			{...props}
		>
			<div
				className="jp-tatami-room"
				style={
					{
						"--jp-cols": plan.cols,
						"--jp-rows": plan.rows,
					} as React.CSSProperties
				}
			>
				{plan.mats.map((mat, i) => (
					<div
						key={`${mat.x}-${mat.y}`}
						data-slot="tatami-mat"
						data-orientation={matOrientation(mat)}
						className="jp-mat"
						style={
							{
								"--jp-col": `${mat.x + 1} / span ${mat.w}`,
								"--jp-row": `${mat.y + 1} / span ${mat.h}`,
							} as React.CSSProperties
						}
					>
						{items[i] !== undefined && (
							<div className="jp-mat-content">{items[i]}</div>
						)}
					</div>
				))}
			</div>
		</div>
	);
}
