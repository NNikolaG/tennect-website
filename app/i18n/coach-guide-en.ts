import type { CoachGuideCopy } from "./coach-guide";

export const enCoachGuide = {
  title: "Your coaching day on Tennect.",
  navLabel: "Coaching tools",
  evidence: {
    titles: {
      profile: "Your profile as players see it",
      availability: "Working days and available slots",
      bookings: "Requests, invitations and manual bookings",
      statistics: "Occupancy and demand",
      media: "Photos, videos and posts",
    },
    note: "Open any screen to see it at full size.",
    open: "Open original screen",
    close: "Close screenshot preview",
    captions: {
      "public-overview": "Rates and locations",
      "public-details": "Certifications, levels and lesson formats",
      "public-slots": "Available times",
      schedule: "Weekly schedule",
      workdays: "Working days",
      periods: "Times and courts",
      requests: "Player request",
      invite: "Invite a player",
      manual: "Manual booking",
      stats: "Monthly overview",
      demand: "Amounts and demand",
      "media-photos": "Photos",
      "media-videos": "Clips",
      news: "Posts",
    },
  },
  profile: {
    nav: "Profile",
    title: "Show what you teach and where.",
    copy: "Players can see your experience, languages, certifications and the levels you coach. They can compare private and group rates, check where you teach and choose an available time.",
  },
  availability: {
    nav: "Schedule",
    title: "Your schedule. Your rules.",
    copy: "Choose your working days, courts and lesson length: 30, 60 or 90 minutes. Players see the times you make available and can request a lesson.",
    guideLink: "How do I set up my schedule?",
  },
  bookings: {
    nav: "Bookings",
    title: "Three ways to schedule a lesson.",
    copy: "Accept or decline a player’s request, send an invitation through Tennect or book manually for someone without the app. All your lessons appear in one schedule.",
  },
  statistics: {
    nav: "Statistics",
    title: "See when players book most often.",
    copy: "Track how full your schedule is by day and hour, how many players you teach and how many hours you spend on court. Review lesson fees by currency. Tennect records fees but doesn’t collect payments.",
    access: "Detailed statistics are available with Coach Pro.",
  },
  media: {
    nav: "Media and posts",
    title: "Show what a lesson looks like.",
    copy: "Add photos and short clips to your profile. In News, share what you practiced and what you’ll work on next time.",
    galleryTitle: "From the court",
    photoAlt: "A coach watches the player’s follow-through during a forehand drill.",
    clips: {
      service: "The serve toss",
      footwork: "Footwork around cones",
    },
    news: {
      label: "News → Posts",
      title: "From today’s clay-court practice",
      copy: "We worked on an early turn for the forehand, then added a split step and recovery to the baseline.",
    },
  },
} satisfies CoachGuideCopy;
