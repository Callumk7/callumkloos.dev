import { getCollection, type CollectionEntry } from "astro:content";

export type ProjectEntry = CollectionEntry<"projects">;

/** The plain data a project's UI needs, detached from Astro's collection entry. */
export type Project = ProjectEntry["data"] & {
	id: string;
	href: string;
};

/** Published project entries, in display order. */
export async function getProjectEntries(): Promise<ProjectEntry[]> {
	const entries = await getCollection("projects", ({ data }) => !data.draft);
	return entries.sort((a, b) => a.data.order - b.data.order || b.data.year - a.data.year);
}

export function toProject(entry: ProjectEntry): Project {
	return { ...entry.data, id: entry.id, href: `/projects/${entry.id}/` };
}
