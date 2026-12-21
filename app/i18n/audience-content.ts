import type { Locale } from "./types";
import type { Audience } from "../audience-paths";
import { enAudience } from "./audience-en";
import { ruAudience } from "./audience-ru";
import { srAudience } from "./audience-sr";

type AudiencePageContent = {
  label: string;
  choice: string;
  invitation: string;
  title: string | readonly [string, string, string];
  lead: string;
  explore: string;
  previewAlt: string;
  cta: { kicker: string; title: string; copy: string; button: string };
  metadata: { title: string; description: string };
};

export type AudienceContent = {
  skip: string;
  playerSearchAlt: string;
  home: {
    title: string;
    lead: string;
    community: string;
    about: { label: string; title: string; mission: string; copy: string };
  };
  pages: Record<Audience, AudiencePageContent>;
};

export const audienceContent: Record<Locale, AudienceContent> = {
  en: enAudience,
  sr: srAudience,
  ru: ruAudience,
};
