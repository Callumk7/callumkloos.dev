import type { CvLink } from "../../lib/cv";
import { MetaList } from "../MetaList";
import { TextLink } from "../TextLink";

export function CvHeader({
	name,
	role,
	profile,
	contact,
}: {
	name: string;
	role: string;
	profile: string;
	contact: CvLink[];
}) {
	return (
		<header className="flex flex-col gap-6">
			<div className="flex flex-col gap-1">
				<h1 className="text-2xl font-semibold tracking-tight">{name}</h1>
				<p className="text-foreground-subtle">{role}</p>
			</div>
			<p className="leading-relaxed text-foreground-muted">{profile}</p>
			<MetaList
				rows={contact.map((link) => ({
					label: link.label,
					value: (
						<TextLink href={link.href} className="text-foreground-muted">
							{link.value}
						</TextLink>
					),
				}))}
			/>
		</header>
	);
}
