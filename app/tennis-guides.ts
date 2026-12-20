import type { Audience } from "./audience-paths";
import { coachCaptures } from "./coach-evidence";
import { phoneScreen, playerAvailabilityScreen, searchScreen } from "./showcase-media";

export const guideIds = ["startTennis", "findPartner", "findCoach", "firstLesson", "coachSchedule"] as const;
export type GuideId = (typeof guideIds)[number];
export const featuredGuide: GuideId = "startTennis";

export function isGuideId(page: string): page is GuideId {
  return guideIds.some((id) => id === page);
}

export const guideTopics = {
  startTennis: {
    audience: "players", tone: "forest", feature: "feature-coaches",
    hero: searchScreen("coaches"),
    screens: [searchScreen("players")],
  },
  findPartner: {
    audience: "players", tone: "lime", feature: "feature-players",
    hero: searchScreen("players"),
    screens: [phoneScreen("/media/tennect-gallery-match-ios.webp")],
  },
  findCoach: {
    audience: "players", tone: "cream", feature: "feature-coaches",
    hero: searchScreen("coaches"),
    screens: [playerAvailabilityScreen],
  },
  firstLesson: {
    audience: "players", tone: "clay", feature: "feature-coaches",
    hero: searchScreen("coaches"),
    screens: [playerAvailabilityScreen],
  },
  coachSchedule: {
    audience: "coaches", tone: "forest", feature: "coach-availability",
    hero: phoneScreen(coachCaptures.schedule),
    screens: [coachCaptures.workdays, coachCaptures.periods, coachCaptures.requests].map(phoneScreen),
  },
} as const;

export function guidesFor(audience: Audience) {
  return guideIds.filter((id) => guideTopics[id].audience === audience);
}
