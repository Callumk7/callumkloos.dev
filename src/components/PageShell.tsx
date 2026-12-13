import type { ReactNode } from "react";
import { SiteFooter } from "./SiteFooter";

/**
 * The centred column every page sits in. An `aside` (e.g. a table of contents) sticks in the
 * margin to the right of the column on wide screens, without moving the column off-centre.
 */
export function PageShell({ children, aside }: { children: ReactNode; aside?: ReactNode }) {
	return (
		<div className="mx-auto flex min-h-dvh max-w-2xl flex-col px-6 py-16 sm:py-24">
			<main className="relative flex-1">
				{children}
				{aside && (
					<aside className="absolute top-0 left-full ml-24 hidden xl:block print:hidden">
						{/* Fixed, so it stays in the middle of the screen however far you scroll. With no
						    `left` set it keeps its natural horizontal position, beside the column. */}
						<div className="fixed top-1/2 w-44 -translate-y-1/2">{aside}</div>
					</aside>
				)}
			</main>
			<SiteFooter />
		</div>
	);
}
