import type { ReactNode } from "react";
import { SiteFooter } from "./SiteFooter";

/** The centred column every page sits in. */
export function PageShell({ children }: { children: ReactNode }) {
	return (
		<div className="mx-auto flex min-h-dvh max-w-2xl flex-col px-6 py-16 sm:py-24">
			<main className="flex-1">{children}</main>
			<SiteFooter />
		</div>
	);
}
