/** A role or course. Dates are "YYYY-MM"; leave `end` out for a current role. */
export interface CvEntry {
	title: string;
	organisation: string;
	start: string;
	end?: string;
	summary?: string;
	highlights?: string[];
}

export interface CvLink {
	label: string;
	value: string;
	href: string;
}

export interface SkillGroup {
	label: string;
	items: string[];
}

export const cv = {
	role: "Software engineer",
	profile:
		"Full-stack software engineer with a background in product management and UX design. I focus on building thoughtful frontend experiences with React and TypeScript, while working comfortably across the stack from UI implementation to backend services and databases.",
	contact: [
		{ label: "Email", value: "callumkloos@gmail.com", href: "mailto:callumkloos@gmail.com" },
		{ label: "Bluesky", value: "callumkloos.dev", href: "https://bsky.app/profile/callumkloos.dev" },
	] satisfies CvLink[],
	experience: [
		{
			title: "Software Engineer",
			organisation: "Beacon",
			start: "2025-12",
			summary:
				"Focused on frontend development and design implementation, building large features from design through to production. Work spans React frontends and the wider stack, including Java microservices backend systems.",
		},
		{
			title: "Freelance Web Development",
			organisation: "Freelance",
			start: "2025-04",
			end: "2025-10",
			summary:
				"Worked in a two-person design and development team to modernise a legacy ColdFusion application in the enterprise time-keeping space. Focus was on creating composable components using pure HTML, JavaScript, and a custom BEM-based CSS style structure. Completed implementation of a full redesign of the client-facing app.",
		},
		{
			title: "Freelance Web Development",
			organisation: "Self-directed Learning",
			start: "2024-04",
			end: "2025-04",
			summary:
				"Dedicated extensive hours into developing a strong proficiency in JavaScript, TypeScript, HTML, CSS, and React. Some projects I worked on include:",
			highlights: ["playQ.xyz", "Game Master", "This Little Piggy Richmond"],
		},
		{
			title: "UX and Product Design",
			organisation: "Cambrian Games",
			start: "2022-04",
			end: "2023-06",
			summary:
				"Led UX research and design at an early stage startup, which was building a collaborative AI-driven game building platform.",
			highlights: [
				"Conducted over 30 user interviews to develop the company's key user personas",
				"Designed and tested the MVP platform, which was used to create over 400 games",
			],
		},
		{
			title: "Product Manager",
			organisation: "Receipt Bank (now Dext)",
			start: "2017-06",
			end: "2020-09",
			summary:
				"Receipt Bank (now Dext) is a fast paced, high growth company using artificial intelligence to disrupt the accounting space.",
			highlights: [
				"Led a team of 5 developers and 2 designers",
				"Grew product led trial conversion from 0 - 15%",
				"Grew adoption of automated document collection to over 60% from 0",
				"Strongly advocated for and developed user-centric adoption and engagement metrics to inform and drive product strategy",
			],
		},
	] satisfies CvEntry[],
	education: [
		{
			title: "UX Immersion Course",
			organisation: "CareerFoundry",
			start: "2020-11",
			end: "2021-06",
		},
		{
			title: "MEng Mechanical Engineering (With Merit)",
			organisation: "University of Strathclyde, Glasgow",
			start: "2009-09",
			end: "2015-06",
		},
	] satisfies CvEntry[],
	skills: [
		{
			label: "Technical",
			items: [
				"HTML5",
				"CSS",
				"JavaScript",
				"TypeScript",
				"React",
				"Astro",
				"Elixir",
				"Phoenix",
				"Node.js",
				"Hono",
				"Java",
				"Spring Boot",
				"PostgreSQL",
				"SQLite",
				"Git",
			],
		},
		{
			label: "Product and UX",
			items: [
				"Agile",
				"Scrum",
				"User Research",
				"Wireframing and Prototyping",
				"User Story Development",
				"Product Roadmapping",
				"Stakeholder Management",
			],
		},
		{
			label: "Professional",
			items: ["Leadership", "Cross team collaboration", "Problem Solving", "Project Management"],
		},
	] satisfies SkillGroup[],
};

/** The CV's sections, in page order. Drives both the page and its table of contents. */
export const cvSections = [
	{ id: "experience", title: "Experience" },
	{ id: "education", title: "Education" },
	{ id: "skills", title: "Skills" },
] as const;

export type CvSectionId = (typeof cvSections)[number]["id"];
