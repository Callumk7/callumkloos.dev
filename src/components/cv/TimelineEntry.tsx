import type { CvEntry } from "../../lib/cv";
import { formatMonth } from "../../lib/dates";

export function TimelineEntry({ entry }: { entry: CvEntry }) {
	return (
		<li className="grid gap-2 py-6 break-inside-avoid sm:grid-cols-[9.5rem_1fr] sm:gap-6">
			<p className="text-sm tabular-nums text-foreground-subtle sm:pt-0.5">
				<time dateTime={entry.start}>{formatMonth(entry.start)}</time>
				{" – "}
				{entry.end ? <time dateTime={entry.end}>{formatMonth(entry.end)}</time> : "Present"}
			</p>
			<div>
				<h3 className="font-medium">{entry.title}</h3>
				<p className="text-sm text-foreground-subtle">{entry.organisation}</p>
				{entry.summary && (
					<p className="mt-3 leading-relaxed text-foreground-muted">{entry.summary}</p>
				)}
				{entry.highlights && entry.highlights.length > 0 && (
					<ul className="mt-3 list-disc space-y-1.5 pl-5 leading-relaxed text-foreground-muted marker:text-foreground-subtle">
						{entry.highlights.map((highlight) => (
							<li key={highlight}>{highlight}</li>
						))}
					</ul>
				)}
			</div>
		</li>
	);
}
