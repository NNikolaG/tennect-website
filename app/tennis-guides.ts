import { coachCaptures } from "./coach-evidence";
import { phoneScreen, playerAvailabilityScreen, searchScreen } from "./showcase-media";

export const guideIds = ["findPartner", "findCoach", "firstLesson", "coachSchedule"] as const;
export type GuideId = (typeof guideIds)[number];

export function isGuideId(page: string): page is GuideId {
  return guideIds.some((id) => id === page);
}

export const guideTopics = {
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
