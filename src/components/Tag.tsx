import type { ReactNode } from "react";

/** A small pill for short labels such as skills or technologies. */
export function Tag({ children }: { children: ReactNode }) {
	return (
		<span className="inline-flex items-center rounded-full border border-border bg-surface px-2.5 py-0.5 text-xs text-foreground-muted">
			{children}
		</span>
	);
}

/** A wrapping row of tags, marked up as a list. */
export function TagList({ items, label }: { items: string[]; label?: string }) {
	return (
		<ul className="flex flex-wrap gap-1.5" aria-label={label}>
			{items.map((item) => (
				<li key={item}>
					<Tag>{item}</Tag>
				</li>
			))}
		</ul>
	);
}
