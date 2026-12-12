import { cv } from "../../lib/cv";
import { site } from "../../lib/site";
import { BackLink } from "../BackLink";
import { CvHeader } from "../cv/CvHeader";
import { CvSection } from "../cv/CvSection";
import { SkillList } from "../cv/SkillList";
import { Timeline } from "../cv/Timeline";
import { PageShell } from "../PageShell";

export function CvPage() {
	return (
		<PageShell>
			<BackLink />
			<div className="mt-10">
				<CvHeader name={site.name} role={cv.role} profile={cv.profile} contact={cv.contact} />
			</div>
			<CvSection title="Experience">
				<Timeline entries={cv.experience} />
			</CvSection>
			<CvSection title="Education">
				<Timeline entries={cv.education} />
			</CvSection>
			<CvSection title="Skills">
				<SkillList groups={cv.skills} />
			</CvSection>
		</PageShell>
	);
}
