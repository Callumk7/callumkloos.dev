import type { Project } from "../../lib/projects";

export function ProjectListItem({ project }: { project: Project }) {
	return (
		<li>
			<a
				href={project.href}
				className="group flex items-baseline justify-between gap-6 py-5"
			>
				<div className="flex flex-col gap-1">
					<span className="font-medium transition-colors group-hover:text-accent">
						{project.title}
					</span>
					<span className="text-sm text-foreground-muted">{project.summary}</span>
				</div>
				<span className="shrink-0 text-sm tabular-nums text-foreground-subtle">
					{project.year}
				</span>
			</a>
		</li>
	);
}
