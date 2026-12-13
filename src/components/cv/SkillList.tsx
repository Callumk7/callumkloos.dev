import type { SkillGroup } from "../../lib/cv";
import { TagList } from "../Tag";

/** Skill groups as rows of tags. The label column lines up with the dates in the timeline above. */
export function SkillList({ groups }: { groups: SkillGroup[] }) {
	return (
		<dl className="divide-y divide-border border-y border-border">
			{groups.map((group) => (
				<div
					key={group.label}
					className="grid gap-3 py-5 break-inside-avoid sm:grid-cols-[9.5rem_1fr] sm:gap-6"
				>
					<dt className="text-sm text-foreground-subtle sm:pt-0.5">{group.label}</dt>
					<dd>
						<TagList items={group.items} label={group.label} />
					</dd>
				</div>
			))}
		</dl>
	);
}
