import { site } from "../lib/site";

export function SiteFooter() {
	return (
		<footer className="mt-24 text-sm text-emerald-50/40">
			© {new Date().getFullYear()} {site.name}
		</footer>
	);
}
