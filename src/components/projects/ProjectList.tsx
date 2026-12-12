import type { Project } from "../../lib/projects";
import { SectionHeading } from "../SectionHeading";
import { ProjectListItem } from "./ProjectListItem";

export function ProjectList({ projects }: { projects: Project[] }) {
	return (
		<section className="mt-20">
			<SectionHeading>Projects</SectionHeading>
			<ul className="mt-4 divide-y divide-border border-y border-border">
				{projects.map((project) => (
					<ProjectListItem key={project.id} project={project} />
				))}
			</ul>
		</section>
	);
}
