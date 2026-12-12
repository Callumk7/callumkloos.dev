import type { CvEntry } from "../../lib/cv";
import { TimelineEntry } from "./TimelineEntry";

/** A list of roles or courses, most recent first. */
export function Timeline({ entries }: { entries: CvEntry[] }) {
	return (
		<ol className="divide-y divide-border border-y border-border">
			{entries.map((entry) => (
				<TimelineEntry key={`${entry.organisation}-${entry.start}`} entry={entry} />
			))}
		</ol>
	);
}
