export const site = {
	name: "Callum Kloos",
	description: "Callum Kloos — developer.",
	intro: "Developer. A few things I've worked on are below.",
	// Swap these for your real profiles.
	links: [
		{ label: "CV", href: "/cv/" },
		{ label: "GitHub", href: "https://github.com/" },
		{ label: "LinkedIn", href: "https://www.linkedin.com/" },
		{ label: "Email", href: "mailto:hello@callumkloos.dev" },
	],
};

export type SiteLink = (typeof site.links)[number];
