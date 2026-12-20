import type { CoachGuideCopy } from "./coach-guide";

export const enCoachGuide = {
  title: "Your coaching day on Tennect.",
  intro: "See what players find on your profile and how you can run your schedule, handle requests and keep track of lessons.",
  navLabel: "Coach guide",
  evidence: {
    titles: {
      profile: "Editing your profile",
      availability: "Working days and available slots",
      bookings: "Requests, invitations and manual bookings",
      statistics: "Occupancy and demand",
      media: "Photos, videos and posts",
    },
    note: "Swipe through the screenshots or open one at full size.",
    open: "Open original screen",
    captions: {
      pricing: "Edit experience, languages and rates",
      levels: "Choose the player levels you teach",
      formats: "Select lesson formats",
      locations: "Add courts and a travel radius",
      certificates: "Find and add certificates",
      schedule: "In Schedule, tap Edit next to Working days",
      workdays: "Schedule · Edit: select and enable working days",
      periods: "Add time windows, courts and slot duration",
      requests: "Player request: confirm or decline",
      invite: "Select a player with an account and prepare an invitation",
      manual: "Enter a name and book for someone without an account",
      stats: "Coach Pro · monthly overview and utilization",
      demand: "Coach Pro · recorded amounts and demand",
      "media-photos": "Media · Training photos",
      "media-videos": "Media · Video clips",
      news: "News → Posts · Training recap",
    },
  },
  profile: {
    nav: "Profile",
    title: "Show what you teach and where.",
    copy: "Players open your profile from search to compare prices, check your availability and find out where you coach.",
    fields: [
      { title: "Experience, levels and languages", copy: "Enter the year you started coaching, the languages you teach in and the levels you work with, from starters to advanced players." },
      { title: "Formats and prices", copy: "List individual lessons, group lessons or hitting sessions. Add individual and group hourly rates in your currency and indicate whether court hire is included." },
      { title: "Certifications", copy: "Find your qualifications in the catalogue by name or country. Your profile shows the certificate name, issuer and year when available." },
      { title: "Courts and locations", copy: "Add the courts you coach at. If you travel to other courts, set how far you’re willing to go." },
    ],
  },
  availability: {
    nav: "Availability",
    title: "Open the times that suit you.",
    copy: "In Schedule, tap Edit next to Working days. Pick a day at the top of the screen, turn on Working day, add the time windows and save.",
    steps: [
      { title: "Pick your working days", copy: "Mark the days you want to work and leave the others as days off." },
      { title: "Add time windows and courts", copy: "Set a start and end time for one or more windows during the day, and associate them with the courts you use then." },
      { title: "Set the slot duration", copy: "Choose 30, 60 or 90 minutes. Tennect turns your time windows into slots players can request." },
    ],
  },
  bookings: {
    nav: "Bookings",
    title: "Three ways to schedule a lesson.",
    copy: "Player requests, invitations you send and lessons agreed outside the app all live in the same schedule.",
    scenarios: [
      { title: "A player sends you a request", copy: "A player picks an open slot from your profile. The request appears in notifications and as pending in your schedule. Check the format, time and court, and confirm or decline it." },
      { title: "You invite a player who uses Tennect", copy: "Open a free slot, choose the format, select the player in the app and send an invitation. The player can respond in the app." },
      { title: "You manually book for someone without the app", copy: "If you agreed by phone or in person, enter their name, choose a court and add lesson and court prices if needed. The booking stays in your schedule without requiring an account for that person." },
    ],
  },
  statistics: {
    nav: "Statistics",
    title: "See how your schedule fills up.",
    copy: "Open Statistics from Schedule. Review a week, month, year or all time to see how much time you spend coaching and when slots fill up.",
    access: "Detailed statistics are available with Coach Pro.",
    details: [
      { title: "Sessions and attendance", copy: "Review utilization, hours taught, unique players and the split between individual and group lessons." },
      { title: "History by player", copy: "Open individual session records to see who attended, how often and whether the lesson was booked in Tennect or manually." },
      { title: "Demand and recorded amounts", copy: "Spot quieter hours or days and review recorded amounts for lessons held, by currency. Tennect records these amounts; it does not collect payments here." },
    ],
  },
  media: {
    nav: "Media and posts",
    title: "Show what a lesson looks like.",
    copy: "On your coach profile, players can browse photos and clips in Media. In News, under Posts, share a short recap of a lesson with a photo or video.",
    galleryTitle: "From the court",
    photo: { title: "Forehand on clay", copy: "A coach watches the player’s follow-through during a forehand drill." },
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
