import type { SkillGroup } from "../../lib/cv";
import { MetaList } from "../MetaList";

export function SkillList({ groups }: { groups: SkillGroup[] }) {
	return (
		<MetaList
			rows={groups.map((group) => ({
				label: group.label,
				value: <span className="leading-relaxed">{group.items.join(", ")}</span>,
			}))}
		/>
	);
}
