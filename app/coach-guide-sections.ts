export const coachGuideSections = ["profile", "availability", "bookings", "statistics", "media"] as const;
export type CoachGuideSection = (typeof coachGuideSections)[number];
