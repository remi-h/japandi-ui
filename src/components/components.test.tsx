import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { Enso, ensoPath, Hanko, Shoji, Tatami } from "./index";

afterEach(cleanup);

describe("Tatami", () => {
	it("lays each child on its own mat, in plan order", () => {
		const { container } = render(
			<Tatami jo={4.5}>
				<span>a</span>
				<span>b</span>
				<span>c</span>
			</Tatami>,
		);
		const mats = container.querySelectorAll('[data-slot="tatami-mat"]');
		expect(mats).toHaveLength(5);
		expect(mats[0].textContent).toBe("a");
		expect(mats[0].getAttribute("data-orientation")).toBe("horizontal");
		expect(mats[1].getAttribute("data-orientation")).toBe("vertical");
		expect(mats[4].getAttribute("data-orientation")).toBe("square");
		expect(mats[4].textContent).toBe("");
	});

	it("drops children beyond the room's mats", () => {
		render(
			<Tatami jo={2}>
				<span>1</span>
				<span>2</span>
				<span>3</span>
			</Tatami>,
		);
		expect(screen.queryByText("3")).toBeNull();
	});
});

describe("Enso", () => {
	it("is an accessible progress bar", () => {
		render(<Enso value={140} label="Upload" />);
		const bar = screen.getByRole("progressbar", { name: "Upload" });
		expect(bar.getAttribute("aria-valuenow")).toBe("100");
	});

	it("omits aria-valuenow when indeterminate", () => {
		render(<Enso label="Loading" />);
		expect(screen.getByRole("progressbar").hasAttribute("aria-valuenow")).toBe(
			false,
		);
	});

	it("draws nothing at zero and a closed outline otherwise", () => {
		expect(ensoPath(0)).toBe("");
		expect(ensoPath(0.5)).toMatch(/^M.*Z$/);
	});
});

describe("Shoji & Hanko", () => {
	it("expose their options as data attributes for styling", () => {
		const { container } = render(
			<>
				<Shoji pattern="fukiyose" lit />
				<Hanko tone="ai" tilt>
					新
				</Hanko>
			</>,
		);
		const shoji = container.querySelector('[data-slot="shoji"]');
		expect(shoji?.getAttribute("data-pattern")).toBe("fukiyose");
		expect(shoji?.getAttribute("data-lit")).toBe("true");
		expect(screen.getByText("新").getAttribute("data-tone")).toBe("ai");
	});
});
