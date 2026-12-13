import type { ReactNode } from "react";
import { SectionHeading } from "../SectionHeading";

export function CvSection({ id, title, children }: { id: string; title: string; children: ReactNode }) {
	return (
		<section id={id} aria-labelledby={`${id}-heading`} className="mt-16 scroll-mt-24">
			<SectionHeading id={`${id}-heading`}>{title}</SectionHeading>
			<div className="mt-4">{children}</div>
		</section>
	);
}
