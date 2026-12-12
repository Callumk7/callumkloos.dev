import type { ReactNode } from "react";
import type { Project } from "../../lib/projects";
import { BackLink } from "../BackLink";
import { PageShell } from "../PageShell";
import { CaseStudyHeader } from "../projects/CaseStudyHeader";
import { ProjectMeta } from "../projects/ProjectMeta";

/** A project's page. `children` is the rendered Markdown body. */
export function CaseStudyPage({ project, children }: { project: Project; children: ReactNode }) {
	return (
		<PageShell>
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
