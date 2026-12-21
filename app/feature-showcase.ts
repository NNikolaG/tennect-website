import { coachAsPlayer, phoneScreen, playerAvailabilityScreen, searchScreen } from "./showcase-media";

export const featureShowcase = {
  players: [
    { id: "players", analyticsId: "feature_01", ...searchScreen("players") },
    { id: "courts", analyticsId: "feature_02", ...searchScreen("courts") },
    { id: "match", analyticsId: "feature_03", ...phoneScreen("/media/tennect-gallery-match-ios.webp") },
    { id: "progress", analyticsId: "feature_progress", ...phoneScreen("/media/tennect-gallery-ranking-ios.webp") },
  ],
  training: [
    { id: "coaches", analyticsId: "feature_coach_search", ...searchScreen("coaches") },
    { id: "profile", analyticsId: "feature_coach_profile", ...coachAsPlayer.overview },
    { id: "formats", analyticsId: "feature_training_formats", ...coachAsPlayer.details },
    { id: "request", analyticsId: "feature_training_request", ...coachAsPlayer.slots },
  ],
} as const;

export type ShowcaseAudience = keyof typeof featureShowcase;
export type ShowcaseFeatureId = (typeof featureShowcase)[ShowcaseAudience][number]["id"];

const settingsScreen = { width: 1206, height: 2622 };
export const detailScreens = {
  availability: playerAvailabilityScreen,
  edit: { ...settingsScreen, image: "/media/tennect-edit-availability.png" },
  privacy: { ...settingsScreen, image: "/media/tennect-privacy-settings.png" },
  news: phoneScreen("/media/tennect-gallery-news-ios.webp"),
};

export type DetailScreenId = keyof typeof detailScreens;
export const walkthroughs: Partial<Record<ShowcaseFeatureId, DetailScreenId[]>> = {
  players: ["availability", "edit", "privacy"],
  progress: ["news"],
};
