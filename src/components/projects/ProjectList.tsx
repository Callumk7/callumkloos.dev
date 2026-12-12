import type { Project } from "../../lib/projects";
import { ProjectListItem } from "./ProjectListItem";

export function ProjectList({ projects }: { projects: Project[] }) {
	return (
		<section className="mt-20">
			<h2 className="text-sm font-medium text-emerald-50/40">Projects</h2>
			<ul className="mt-4 divide-y divide-emerald-50/10 border-y border-emerald-50/10">
				{projects.map((project) => (
					<ProjectListItem key={project.id} project={project} />
				))}
			</ul>
		</section>
	);
}
