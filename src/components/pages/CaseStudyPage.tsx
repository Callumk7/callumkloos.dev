import type { ReactNode } from "react";
import type { Project } from "../../lib/projects";
import { BackLink } from "../BackLink";
import { PageShell } from "../PageShell";
import { CaseStudyHeader } from "../projects/CaseStudyHeader";
import { ProjectMeta } from "../projects/ProjectMeta";

/** A project's page. `children` is the rendered Markdown body; `aside` is its table of contents. */
export function CaseStudyPage({
	project,
	aside,
	children,
}: {
	project: Project;
	aside?: ReactNode;
	children: ReactNode;
}) {
	return (
		<PageShell aside={aside}>
			<BackLink />
			<div className="mt-10">
				<CaseStudyHeader project={project} />
			</div>
			<div className="mt-8">
				<ProjectMeta project={project} />
			</div>
			<article className="prose mt-12">{children}</article>
		</PageShell>
	);
}
