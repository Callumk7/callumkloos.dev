import type { ReactNode } from "react";
import { type CvSectionId, cv, cvSections } from "../../lib/cv";
import { site } from "../../lib/site";
import { BackLink } from "../BackLink";
import { CvHeader } from "../cv/CvHeader";
import { CvSection } from "../cv/CvSection";
import { SkillList } from "../cv/SkillList";
import { Timeline } from "../cv/Timeline";
import { PageShell } from "../PageShell";

const sectionContent: Record<CvSectionId, ReactNode> = {
	experience: <Timeline entries={cv.experience} />,
	education: <Timeline entries={cv.education} />,
	skills: <SkillList groups={cv.skills} />,
};

/** `aside` is the table of contents, passed in from the page so it can be hydrated. */
export function CvPage({ aside }: { aside?: ReactNode }) {
	return (
		<PageShell aside={aside}>
			<BackLink />
			<div className="mt-10">
				<CvHeader name={site.name} role={cv.role} profile={cv.profile} contact={cv.contact} />
			</div>
			{cvSections.map((section) => (
				<CvSection key={section.id} id={section.id} title={section.title}>
					{sectionContent[section.id]}
				</CvSection>
			))}
		</PageShell>
	);
}
