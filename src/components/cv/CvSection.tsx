import type { ReactNode } from "react";
import { SectionHeading } from "../SectionHeading";

export function CvSection({ title, children }: { title: string; children: ReactNode }) {
	return (
		<section className="mt-16">
			<SectionHeading>{title}</SectionHeading>
			<div className="mt-4">{children}</div>
		</section>
	);
}
