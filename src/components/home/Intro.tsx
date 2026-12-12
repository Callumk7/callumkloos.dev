import { site } from "../../lib/site";
import { SocialLinks } from "./SocialLinks";

export function Intro() {
	return (
		<header className="flex flex-col gap-4">
			<h1 className="text-2xl font-semibold tracking-tight">{site.name}</h1>
			<p className="text-emerald-50/70">{site.intro}</p>
			<SocialLinks links={site.links} />
		</header>
	);
}
