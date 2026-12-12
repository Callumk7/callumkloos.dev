import { site } from "../../lib/site";
import { IntroLinks } from "./IntroLinks";

export function Intro() {
	return (
		<header className="flex flex-col gap-4">
			<h1 className="text-2xl font-semibold tracking-tight">{site.name}</h1>
			<p className="text-foreground-muted">{site.intro}</p>
			<IntroLinks links={site.links} />
		</header>
	);
}
