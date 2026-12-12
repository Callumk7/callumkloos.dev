import type { Project } from "../../lib/projects";

export function CaseStudyHeader({ project }: { project: Project }) {
	return (
		<header className="flex flex-col gap-3">
			<h1 className="text-2xl font-semibold tracking-tight">{project.title}</h1>
			<p className="text-foreground-muted">{project.summary}</p>
		</header>
	);
}
