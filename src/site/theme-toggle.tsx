import { Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";

import { Button } from "@/components";

export function ThemeToggle() {
	const [dark, setDark] = useState<boolean | null>(null);

	useEffect(() => {
		setDark(document.documentElement.classList.contains("dark"));
	}, []);

	const toggle = () => {
		const next = !dark;
		setDark(next);
		document.documentElement.classList.toggle("dark", next);
		try {
			localStorage.setItem("theme", next ? "dark" : "light");
		} catch {}
	};

	const label = dark ? "Switch to daylight" : "Switch to lamplight";
	return (
		<Button
			variant="ghost"
			size="icon"
			onClick={toggle}
			aria-label={label}
			title={label}
		>
			{dark ? <Sun /> : <Moon />}
		</Button>
	);
}

/** Runs before first paint so the page never flashes the wrong theme. */
export const themeScript = `(function(){try{var t=localStorage.getItem("theme");var d=t?t==="dark":matchMedia("(prefers-color-scheme: dark)").matches;document.documentElement.classList.toggle("dark",d)}catch(e){}})()`;
