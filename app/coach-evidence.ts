import type { CoachGuideSection } from "./coach-guide-sections";

export const coachCaptures = {
  "public-overview": "/media/tennect-ios-coach-public-overview.webp",
  "public-details": "/media/tennect-ios-coach-public-details.webp",
  "public-slots": "/media/tennect-ios-coach-public-slots.webp",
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
  profile: ["public-overview", "public-details", "public-slots"],
  availability: ["schedule", "workdays", "periods"],
  bookings: ["requests", "invite", "manual"],
  statistics: ["stats", "demand"],
  media: ["media-photos", "media-videos", "news"],
} as const satisfies Record<CoachGuideSection, readonly CoachCaptureId[]>;
