import type { SiteLink } from "../../lib/site";
import { TextLink } from "../TextLink";

export function SocialLinks({ links }: { links: readonly SiteLink[] }) {
	return (
		<ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
			{links.map((link) => (
				<li key={link.href}>
					<TextLink href={link.href} className="text-emerald-50/70">
						{link.label}
					</TextLink>
				</li>
			))}
		</ul>
	);
}
