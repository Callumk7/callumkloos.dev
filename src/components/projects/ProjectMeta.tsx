import type { Project } from "../../lib/projects";
import { MetaList, type MetaRow } from "../MetaList";
import { TextLink } from "../TextLink";

/** The year / role / stack / link details shown above a case study. */
export function ProjectMeta({ project }: { project: Project }) {
	const rows: MetaRow[] = [{ label: "Year", value: project.year }];
	if (project.role) rows.push({ label: "Role", value: project.role });
	if (project.stack.length > 0) rows.push({ label: "Stack", value: project.stack.join(", ") });
	if (project.url) {
		rows.push({
			label: "Link",
			value: (
				<TextLink href={project.url} className="text-foreground-muted">
					{new URL(project.url).hostname}
				</TextLink>
			),
		});
	}

	return <MetaList rows={rows} />;
}
