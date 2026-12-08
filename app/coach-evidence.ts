import type { CoachGuideSection } from "./coach-guide-sections";

export const coachCaptures = {
  pricing: "/media/tennect-ios-coach-pricing.webp",
  levels: "/media/tennect-ios-coach-levels.webp",
  formats: "/media/tennect-ios-coach-formats.webp",
  locations: "/media/tennect-ios-coach-locations.webp",
  certificates: "/media/tennect-ios-coach-certificates.webp",
  schedule: "/media/tennect-coach-schedule-v2.webp",
  workdays: "/media/tennect-ios-coach-workdays.webp",
  periods: "/media/tennect-ios-coach-periods.webp",
  requests: "/media/tennect-coach-requests-v2.webp",
  invite: "/media/tennect-ios-coach-invite.webp",
  manual: "/media/tennect-ios-coach-manual.webp",
  stats: "/media/tennect-ios-coach-stats.webp",
  demand: "/media/tennect-ios-coach-demand.webp",
  "media-photos": "/media/tennect-ios-coach-media-photos.webp",
  "media-videos": "/media/tennect-ios-coach-media-videos.webp",
  news: "/media/tennect-ios-coach-news.webp",
} as const;

export type CoachCaptureId = keyof typeof coachCaptures;

export const coachEvidenceSections = {
  profile: ["pricing", "levels", "formats", "locations", "certificates"],
  availability: ["schedule", "workdays", "periods"],
  bookings: ["requests", "invite", "manual"],
  statistics: ["stats", "demand"],
  media: ["media-photos", "media-videos", "news"],
} as const satisfies Record<CoachGuideSection, readonly CoachCaptureId[]>;
