import type { Locale } from "./types";
import type { GuideId } from "../tennis-guides";
import { enTennisGuides } from "./tennis-guides-en";
import { srTennisGuides } from "./tennis-guides-sr";
import { ruTennisGuides } from "./tennis-guides-ru";

export type TennisGuideCopy = {
  title: string;
  label: string;
  summary: string;
  lead: string;
  steps: readonly { title: string; copy: string }[];
  note: string;
  hero: { caption: string; alt: string };
  evidence: {
    title: string;
    copy: string;
    screens: readonly { caption: string; alt: string }[];
  };
  faq: readonly { question: string; answer: string }[];
  featureLink: string;
  cta: { title: string; copy: string };
};

export type TennisGuidesContent = {
  library: {
    nav: string;
    heading: string;
    description: string;
    photoAlt: string;
  };
  common: {
    title: string; players: string; training: string; coaches: string; read: string; explore: string;
    breadcrumb: string; steps: string; faq: string; related: string; downloadKicker: string;
    all: string; screenNav: string;
    beginnerLink: string;
  };
  guides: Record<GuideId, TennisGuideCopy>;
};

export const tennisGuidesContent: Record<Locale, TennisGuidesContent> = {
  en: enTennisGuides, sr: srTennisGuides, ru: ruTennisGuides,
};
