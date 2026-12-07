import { cn } from "@/lib/utils";

/** A four-and-a-half mat room, seen from above. */
export function LogoMark({ className }: { className?: string }) {
	return (
		<svg
			viewBox="0 0 32 32"
			aria-hidden="true"
			className={cn("size-7 shrink-0", className)}
		>
			<rect width="32" height="32" rx="2" className="fill-heri" />
			<g className="fill-tatami">
				<rect x="2" y="2" width="18.5" height="8.5" />
				<rect x="21.5" y="2" width="8.5" height="18.5" />
				<rect x="11.5" y="21.5" width="18.5" height="8.5" />
				<rect x="2" y="11.5" width="8.5" height="18.5" />
			</g>
			<rect x="11.5" y="11.5" width="9" height="9" className="fill-seal" />
		</svg>
	);
}
