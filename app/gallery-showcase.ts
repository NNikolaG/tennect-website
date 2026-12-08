import { phoneScreen, searchScreen } from "./showcase-media";

export const galleryShowcase = [
  { id: "availability", analyticsId: "gallery_01", ...phoneScreen("/media/tennect-gallery-availability-ios.webp") },
  { id: "matches", analyticsId: "gallery_02", ...phoneScreen("/media/tennect-gallery-match-ios.webp") },
  { id: "courts", analyticsId: "gallery_03", ...searchScreen("courts") },
  { id: "coaches", analyticsId: "gallery_coach_search", ...searchScreen("coaches") },
  { id: "ranking", analyticsId: "gallery_04", ...phoneScreen("/media/tennect-gallery-ranking-ios.webp") },
  { id: "news", analyticsId: "gallery_05", ...phoneScreen("/media/tennect-gallery-news-ios.webp") },
] as const;

export type GalleryItemId = (typeof galleryShowcase)[number]["id"];
