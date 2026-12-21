import type { CoachGuideSection } from "../coach-guide-sections";
import type { CoachCaptureId } from "../coach-evidence";
import type { Locale } from "./types";
import { enCoachGuide } from "./coach-guide-en";
import { ruCoachGuide } from "./coach-guide-ru";
import { srCoachGuide } from "./coach-guide-sr";

type CopyBlock = { title: string; copy: string };
type Section = CopyBlock & { nav: string };

export type CoachGuideCopy = {
  title: string;
  navLabel: string;
  evidence: {
    titles: Record<CoachGuideSection, string>;
    note: string;
    open: string;
    close: string;
    captions: Record<CoachCaptureId, string>;
  };
  availability: Section & { guideLink: string };
  statistics: Section & { access: string };
  media: Section & {
    galleryTitle: string;
    photoAlt: string;
    clips: { service: string; footwork: string };
    news: CopyBlock & { label: string };
  };
} & Record<CoachGuideSection, Section>;

export const coachGuide: Record<Locale, CoachGuideCopy> = {
  en: enCoachGuide,
  sr: srCoachGuide,
  ru: ruCoachGuide,
};
