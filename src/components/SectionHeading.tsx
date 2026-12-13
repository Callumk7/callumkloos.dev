import type { ReactNode } from "react";

/** The small, quiet label that opens a section ("Projects", "Experience"). */
export function SectionHeading({ id, children }: { id?: string; children: ReactNode }) {
	return (
		<h2 id={id} className="text-sm font-medium text-foreground-subtle">
			{children}
		</h2>
	);
}
