import { localePaths, type Locale } from "./i18n";
import { guideIds } from "./tennis-guides";

export const audiences = ["players", "training", "coaches"] as const;
export type Audience = (typeof audiences)[number];
export const siteSections = [...audiences, "guides", ...guideIds] as const;
export type SiteSection = (typeof siteSections)[number];
export type SitePage = "home" | SiteSection;

const sectionSlugs: Record<Locale, Record<SiteSection, string>> = {
  en: {
    guides: "guides", startTennis: "start-tennis-as-an-adult",
    players: "players", training: "tennis-lessons", coaches: "coaches", findCoach: "find-tennis-coach",
    findPartner: "find-tennis-partner", firstLesson: "book-first-tennis-lesson", coachSchedule: "manage-tennis-coaching",
  },
  sr: {
    guides: "vodici", startTennis: "kako-poceti-igrati-tenis",
    players: "igraci", training: "treninzi", coaches: "treneri", findCoach: "pronadji-teniskog-trenera",
    findPartner: "pronadji-partnera-za-tenis", firstLesson: "zakazi-prvi-teniski-trening", coachSchedule: "organizacija-termina-za-trenere",
  },
  ru: {
    guides: "rukovodstva", startTennis: "kak-nachat-igrat-v-tennis",
    players: "igroki", training: "trenirovki", coaches: "trenery", findCoach: "nayti-tennisnogo-trenera",
    findPartner: "nayti-partnera-po-tennisu", firstLesson: "zapis-na-pervuyu-trenirovku", coachSchedule: "raspisanie-tennisnogo-trenera",
  },
};

export function getPagePath(locale: Locale, page: SitePage = "home") {
  const base = localePaths[locale];
  if (page === "home") return base;
  return `${base === "/" ? "" : base}/${sectionSlugs[locale][page]}`;
}

export function getSectionSlug(locale: Locale, section: SiteSection) {
  return sectionSlugs[locale][section];
}

export function getSectionBySlug(locale: Locale, slug: string) {
  return siteSections.find((section) => getSectionSlug(locale, section) === slug);
}

export function getPageAlternates(page: SitePage = "home") {
  return {
    en: getPagePath("en", page),
    "sr-Latn": getPagePath("sr", page),
    ru: getPagePath("ru", page),
    "x-default": getPagePath("en", page),
  };
}
