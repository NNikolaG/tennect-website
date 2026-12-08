import { phoneScreen, searchScreen } from "./showcase-media";

type FeatureMedia = {
  id: string;
  analyticsId: string;
  tone: "lime" | "forest" | "clay" | "cream";
  image: string;
  width: number;
  height: number;
  presentation: "phone" | "screen";
};

export const featureShowcase = [
  { id: "players", analyticsId: "feature_01", tone: "lime", ...searchScreen("players") },
  { id: "coaches", analyticsId: "feature_coach_search", tone: "forest", ...searchScreen("coaches") },
  { id: "courts", analyticsId: "feature_02", tone: "clay", ...searchScreen("courts") },
  {
    id: "match",
    analyticsId: "feature_03",
    tone: "cream",
    ...phoneScreen("/media/tennect-match-post-v2-ios.webp"),
    presentation: "screen",
  },
] as const satisfies readonly FeatureMedia[];

export type ShowcaseFeatureId = (typeof featureShowcase)[number]["id"];
