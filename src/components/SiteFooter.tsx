import { site } from "../lib/site";

export function SiteFooter() {
	return (
		<footer className="mt-24 text-sm text-foreground-subtle">
			© {new Date().getFullYear()} {site.name}
		</footer>
	);
}
