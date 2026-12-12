import type { Project } from "../../lib/projects";
import { Intro } from "../home/Intro";
import { PageShell } from "../PageShell";
import { ProjectList } from "../projects/ProjectList";

export function HomePage({ projects }: { projects: Project[] }) {
	return (
		<PageShell>
			<Intro />
			<ProjectList projects={projects} />
		</PageShell>
	);
}
