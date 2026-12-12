import { Fragment, type ReactNode } from "react";
import type { Project } from "../../lib/projects";
import { TextLink } from "../TextLink";

/** The year / role / stack / link details shown above a case study. */
export function ProjectMeta({ project }: { project: Project }) {
	const rows: { label: string; value: ReactNode }[] = [{ label: "Year", value: project.year }];
	if (project.role) rows.push({ label: "Role", value: project.role });
	if (project.stack.length > 0) rows.push({ label: "Stack", value: project.stack.join(", ") });
	if (project.url) {
		rows.push({
			label: "Link",
			value: (
				<TextLink href={project.url} className="text-emerald-50/80">
					{new URL(project.url).hostname}
				</TextLink>
			),
		});
	}

	return (
		<dl className="grid grid-cols-[auto_1fr] gap-x-6 gap-y-1 text-sm">
			{rows.map((row) => (
				<Fragment key={row.label}>
					<dt className="text-emerald-50/40">{row.label}</dt>
					<dd className="text-emerald-50/80">{row.value}</dd>
				</Fragment>
			))}
		</dl>
	);
}
