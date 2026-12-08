import { localePaths, type Locale } from "./i18n";

export const audiences = ["players", "coaches"] as const;
export type Audience = (typeof audiences)[number];
export type SitePage = "home" | Audience;

const audienceSlugs: Record<Locale, Record<Audience, string>> = {
  en: { players: "players", coaches: "coaches" },
  sr: { players: "igraci", coaches: "treneri" },
  ru: { players: "igroki", coaches: "trenery" },
};

export function getPagePath(locale: Locale, page: SitePage = "home") {
  const base = localePaths[locale];
  if (page === "home") return base;
  return `${base === "/" ? "" : base}/${audienceSlugs[locale][page]}`;
}

export function getAudienceSlug(locale: Locale, audience: Audience) {
  return audienceSlugs[locale][audience];
}

export function getAudienceBySlug(locale: Locale, slug: string) {
  return audiences.find((audience) => getAudienceSlug(locale, audience) === slug);
}

export function getPageAlternates(page: SitePage = "home") {
  return {
    en: getPagePath("en", page),
    "sr-Latn": getPagePath("sr", page),
    ru: getPagePath("ru", page),
    "x-default": getPagePath("en", page),
  };
}
