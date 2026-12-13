import { useEffect, useState } from "react";

export interface TocItem {
	id: string;
	title: string;
}

/** A section counts as current once its top passes this fraction of the way down the viewport. */
const ACTIVATION_LINE = 0.3;

function findCurrent(ids: string[]): string | undefined {
	// The last section may be too short to ever reach the line, so the bottom of the page selects it.
	const atBottom =
		window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
	if (atBottom) return ids.at(-1);

	const line = window.innerHeight * ACTIVATION_LINE;
	let current = ids[0];
	for (const id of ids) {
		const top = document.getElementById(id)?.getBoundingClientRect().top;
		if (top !== undefined && top <= line) current = id;
	}
	return current;
}

/** "On this page" links to a page's sections, highlighting the one being read. */
export function TableOfContents({ items }: { items: TocItem[] }) {
	const [active, setActive] = useState<string>();

	useEffect(() => {
		const ids = items.map((item) => item.id);
		let frame = 0;
		const update = () => {
			cancelAnimationFrame(frame);
			frame = requestAnimationFrame(() => setActive(findCurrent(ids)));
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
							aria-current={item.id === active ? "location" : undefined}
							className="-ml-px block border-l border-transparent py-1.5 pl-4 text-foreground-subtle transition-colors hover:text-foreground aria-[current=location]:border-accent aria-[current=location]:text-foreground"
						>
							{item.title}
						</a>
					</li>
				))}
			</ol>
		</nav>
	);
}
