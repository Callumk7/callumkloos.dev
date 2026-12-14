import { useEffect, useState } from "react";

export interface TocItem {
	id: string;
	title: string;
}

/** How much of a section must be on screen, in pixels, before it counts as visible. */
const MIN_VISIBLE = 48;

/**
 * The ids of the sections that are on screen. A section runs from its target element to the next
 * section's target or, for the last one, to the end of the element containing it. That way a
 * Markdown heading, which is just the start of its section, works as well as a wrapping <section>.
 */
function findVisible(ids: string[]): string[] {
	const targets = ids.map((id) => document.getElementById(id));
	return ids.filter((_, i) => {
		const target = targets[i];
		if (!target) return false;
		const next = targets[i + 1];
		const top = target.getBoundingClientRect().top;
		const bottom = next
			? next.getBoundingClientRect().top
			: (target.parentElement ?? target).getBoundingClientRect().bottom;
		const onScreen = Math.min(bottom, window.innerHeight) - Math.max(top, 0);
		// A section shorter than the minimum only has to be fully on screen.
		return onScreen > 0 && onScreen >= Math.min(MIN_VISIBLE, bottom - top);
	});
}

function sameIds(a: string[], b: string[]) {
	return a.length === b.length && a.every((id, i) => id === b[i]);
}

/** "On this page" links to a page's sections, highlighting every section on screen. */
export function TableOfContents({ items }: { items: TocItem[] }) {
	const [visible, setVisible] = useState<string[]>([]);

	useEffect(() => {
		const ids = items.map((item) => item.id);
		let frame = 0;
		const update = () => {
			cancelAnimationFrame(frame);
			frame = requestAnimationFrame(() => {
				const next = findVisible(ids);
				setVisible((current) => (sameIds(current, next) ? current : next));
			});
		};

		update();
		window.addEventListener("scroll", update, { passive: true });
		window.addEventListener("resize", update);
		return () => {
			cancelAnimationFrame(frame);
			window.removeEventListener("scroll", update);
			window.removeEventListener("resize", update);
		};
	}, [items]);

	return (
		<nav aria-labelledby="toc-heading">
			<h2 id="toc-heading" className="text-sm font-medium text-foreground-subtle">
				On this page
			</h2>
			<ol className="mt-3 border-l border-border text-sm">
				{items.map((item) => (
					<li key={item.id}>
						<a
							href={`#${item.id}`}
							// Assistive tech gets one current section: the topmost on screen.
							aria-current={item.id === visible[0] ? "location" : undefined}
							data-visible={visible.includes(item.id) || undefined}
							className="-ml-px block border-l border-transparent py-1.5 pl-4 text-foreground-subtle transition-colors hover:text-foreground data-visible:border-accent data-visible:text-foreground"
						>
							{item.title}
						</a>
					</li>
				))}
			</ol>
		</nav>
	);
}
