import { describe, expect, it } from "vitest";

import {
	inauspiciousPoints,
	matOrientation,
	tatamiPlans,
} from "./tatami-layouts";

const sizes = Object.keys(tatamiPlans).map(
	Number,
) as (keyof typeof tatamiPlans)[];

describe.each(sizes)("%s-jō room", (jo) => {
	const plan = tatamiPlans[jo];

	it("holds the right number of mats", () => {
		const area = plan.mats.reduce((sum, m) => sum + m.w * m.h, 0);
		expect(area / 2).toBe(jo);
		expect(plan.cols * plan.rows).toBe(area);
	});

	it("covers the floor exactly once", () => {
		const cells = new Map<string, number>();
		for (const m of plan.mats) {
			for (let x = m.x; x < m.x + m.w; x++) {
				for (let y = m.y; y < m.y + m.h; y++) {
					expect(x).toBeLessThan(plan.cols);
					expect(y).toBeLessThan(plan.rows);
					cells.set(`${x},${y}`, (cells.get(`${x},${y}`) ?? 0) + 1);
				}
			}
		}
		expect(cells.size).toBe(plan.cols * plan.rows);
		expect([...cells.values()].every((n) => n === 1)).toBe(true);
	});

	it("uses only full mats (1×2) and half mats (1×1)", () => {
		for (const m of plan.mats) {
			expect([1, 2]).toContain(m.w * m.h);
		}
	});

	it("is laid auspiciously: four corners never meet", () => {
		expect(inauspiciousPoints(plan)).toEqual([]);
	});
});

describe("inauspiciousPoints", () => {
	it("detects a cross-shaped seam", () => {
		// Four mats in a grid — the funeral layout.
		const grid = {
			cols: 4,
			rows: 2,
			mats: [
				{ x: 0, y: 0, w: 2, h: 1 },
				{ x: 2, y: 0, w: 2, h: 1 },
				{ x: 0, y: 1, w: 2, h: 1 },
				{ x: 2, y: 1, w: 2, h: 1 },
			],
		} as const;
		expect(inauspiciousPoints({ ...grid, mats: [...grid.mats] })).toEqual([
			"2,1",
		]);
	});
});

describe("matOrientation", () => {
	it("reads direction from shape", () => {
		expect(matOrientation({ x: 0, y: 0, w: 2, h: 1 })).toBe("horizontal");
		expect(matOrientation({ x: 0, y: 0, w: 1, h: 2 })).toBe("vertical");
		expect(matOrientation({ x: 0, y: 0, w: 1, h: 1 })).toBe("square");
	});
});
