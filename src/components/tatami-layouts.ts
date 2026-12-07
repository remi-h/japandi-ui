/**
 * Tatami room plans, measured in half-mat units (one unit = 半畳 hanjō, a
 * square). A full mat is 1 × 2 units.
 *
 * Every plan follows 祝儀敷き shūgijiki, the "auspicious" laying: the corners
 * of four mats never meet at a single point. Seams always form T-junctions,
 * which is what gives a tatami room its pinwheel rhythm.
 */

export type MatPlacement = {
	/** column, in half-mat units, from the left */
	x: number;
	/** row, in half-mat units, from the top */
	y: number;
	w: 1 | 2;
	h: 1 | 2;
};

export type TatamiPlan = {
	cols: number;
	rows: number;
	mats: MatPlacement[];
};

export const tatamiPlans = {
	/** 二畳 — two mats side by side */
	2: {
		cols: 2,
		rows: 2,
		mats: [
			{ x: 0, y: 0, w: 1, h: 2 },
			{ x: 1, y: 0, w: 1, h: 2 },
		],
	},
	/** 三畳 */
	3: {
		cols: 3,
		rows: 2,
		mats: [
			{ x: 0, y: 0, w: 1, h: 2 },
			{ x: 1, y: 0, w: 2, h: 1 },
			{ x: 1, y: 1, w: 2, h: 1 },
		],
	},
	/** 四畳半 — four mats turning around a central half mat */
	4.5: {
		cols: 3,
		rows: 3,
		mats: [
			{ x: 0, y: 0, w: 2, h: 1 },
			{ x: 2, y: 0, w: 1, h: 2 },
			{ x: 1, y: 2, w: 2, h: 1 },
			{ x: 0, y: 1, w: 1, h: 2 },
			{ x: 1, y: 1, w: 1, h: 1 },
		],
	},
	/** 六畳 */
	6: {
		cols: 4,
		rows: 3,
		mats: [
			{ x: 0, y: 0, w: 2, h: 1 },
			{ x: 2, y: 0, w: 2, h: 1 },
			{ x: 0, y: 1, w: 1, h: 2 },
			{ x: 1, y: 1, w: 2, h: 1 },
			{ x: 1, y: 2, w: 2, h: 1 },
			{ x: 3, y: 1, w: 1, h: 2 },
		],
	},
	/** 八畳 — six mats framing two in the centre */
	8: {
		cols: 4,
		rows: 4,
		mats: [
			{ x: 0, y: 0, w: 2, h: 1 },
			{ x: 2, y: 0, w: 2, h: 1 },
			{ x: 0, y: 1, w: 1, h: 2 },
			{ x: 1, y: 1, w: 2, h: 1 },
			{ x: 1, y: 2, w: 2, h: 1 },
			{ x: 3, y: 1, w: 1, h: 2 },
			{ x: 0, y: 3, w: 2, h: 1 },
			{ x: 2, y: 3, w: 2, h: 1 },
		],
	},
} satisfies Record<number, TatamiPlan>;

export type TatamiSize = keyof typeof tatamiPlans;

export function matOrientation(mat: MatPlacement) {
	if (mat.w === mat.h) return "square" as const;
	return mat.w > mat.h ? ("horizontal" as const) : ("vertical" as const);
}

/** Interior points where the corners of four mats meet (should be none). */
export function inauspiciousPoints(plan: TatamiPlan) {
	const corners = new Map<string, number>();
	for (const m of plan.mats) {
		for (const [cx, cy] of [
			[m.x, m.y],
			[m.x + m.w, m.y],
			[m.x, m.y + m.h],
			[m.x + m.w, m.y + m.h],
		]) {
			const key = `${cx},${cy}`;
			corners.set(key, (corners.get(key) ?? 0) + 1);
		}
	}
	return [...corners.entries()]
		.filter(([, count]) => count >= 4)
		.map(([key]) => key);
}
