import type { ReactNode } from "react";

/** The small, quiet label that opens a section ("Projects", "Experience"). */
export function SectionHeading({ children }: { children: ReactNode }) {
	return <h2 className="text-sm font-medium text-foreground-subtle">{children}</h2>;
}
