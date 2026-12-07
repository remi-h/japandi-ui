import { Check, Copy } from "lucide-react";
import type * as React from "react";
import { useState } from "react";

import { cn } from "@/lib/utils";

/** Page title block: an English heading with its Japanese source. */
export function PageIntro({
	kanji,
	title,
	children,
}: {
	kanji: string;
	title: string;
	children: React.ReactNode;
}) {
	return (
		<div className="flex gap-6 pt-14 pb-10 sm:gap-10 sm:pt-20">
			<span
				aria-hidden="true"
				className="tategaki hidden font-serif text-5xl leading-none text-seal sm:block"
			>
				{kanji}
			</span>
			<div className="max-w-2xl">
				<h1 className="font-serif text-4xl font-semibold tracking-wide sm:text-5xl">
					{title}
				</h1>
				<div className="mt-5 text-lg leading-relaxed text-muted-foreground">
					{children}
				</div>
			</div>
		</div>
	);
}

export function SectionHeading({
	id,
	kanji,
	reading,
	title,
	children,
}: {
	id: string;
	kanji?: string;
	reading?: string;
	title: string;
	children?: React.ReactNode;
}) {
	return (
		<header className="mb-8 max-w-2xl">
			<h2 id={id} className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
				<span className="font-serif text-3xl font-semibold tracking-wide">
					{title}
				</span>
				{kanji && (
					<span className="font-serif text-xl text-muted-foreground">
						{kanji}
						{reading && <span className="ml-2 text-sm italic">{reading}</span>}
					</span>
				)}
			</h2>
			{children && (
				<div className="mt-3 leading-relaxed text-muted-foreground">
					{children}
				</div>
			)}
		</header>
	);
}

export function CodeBlock({
	code,
	className,
}: {
	code: string;
	className?: string;
}) {
	const [copied, setCopied] = useState(false);
	const copy = async () => {
		try {
			await navigator.clipboard.writeText(code);
			setCopied(true);
			setTimeout(() => setCopied(false), 1500);
		} catch {}
	};
	return (
		<div className={cn("group relative min-w-0", className)}>
			<pre className="overflow-x-auto rounded-sm border border-line bg-surface p-4 pr-12 font-mono text-[0.8125rem] leading-relaxed text-foreground">
				<code>{code}</code>
			</pre>
			<button
				type="button"
				onClick={copy}
				aria-label={copied ? "Copied" : "Copy code"}
				className="absolute top-2.5 right-2.5 grid size-8 cursor-pointer place-items-center rounded-sm text-muted-foreground outline-none transition-colors hover:bg-muted hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
			>
				{copied ? <Check className="size-4" /> : <Copy className="size-4" />}
			</button>
		</div>
	);
}

/** A live example above its source. */
export function Example({
	children,
	code,
	className,
}: {
	children: React.ReactNode;
	code: string;
	className?: string;
}) {
	return (
		<div className="overflow-hidden rounded-sm border border-line">
			<div className={cn("bg-background p-6 sm:p-10", className)}>
				{children}
			</div>
			<CodeBlock
				code={code}
				className="[&_pre]:rounded-none [&_pre]:border-0 [&_pre]:border-t [&_pre]:border-line"
			/>
		</div>
	);
}
