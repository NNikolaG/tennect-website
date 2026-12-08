import type { AudienceContent } from "./audience-content";

export const enAudience = {
  home: {
    title: "Play. Coach. Connect.",
    lead: "Find someone to play with, book a lesson, or give your coaching practice a home on Tennect.",
    community: "Community",
    about: {
      label: "About us",
      title: "The tennis community in one place.",
      mission: "Our mission",
      copy: "We bring together recreational tennis players and anyone who wants to learn. Whether you’re picking up a racket for the first time or already play regularly, Tennect helps you find a playing partner or a coach who can help you improve.",
    },
  },
  pages: {
    players: {
      label: "Players",
      invitation: "Find players, coaches and courts.",
      title: "More time on court.",
      lead: "Find a hitting partner at your level, discover nearby courts and arrange a lesson with a coach who fits your game.",
      explore: "Explore player features",
      previewAlt: "The Tennect app’s player search screen",
      cta: { kicker: "For players", title: "Ready for your next match?", copy: "Find players and coaches, share when you’re free, and get back on court.", button: "Download Tennect" },
      metadata: { title: "Tennis for Players — Find Partners, Coaches & Courts | Tennect", description: "Find tennis partners and courts near you, explore coach profiles, request lessons and organise matches with Tennect." },
    },
    coaches: {
      label: "Coaches",
      invitation: "Show your work, set your schedule and receive lesson requests.",
      title: ["Connect with Players.", "Let Them Book Training", "Sessions with You."],
      lead: "Give players a place to discover your coaching, see when you’re free and request a lesson. Keep your schedule in the same app.",
      explore: "Explore coach features",
      previewAlt: "Tennect coach profile showing lesson prices, locations and certifications",
      cta: { kicker: "For coaches", title: "Make it easier for players to find you.", copy: "Download Tennect and create your coach profile in the app.", button: "Download Tennect" },
      metadata: { title: "Tennect for Tennis Coaches — Profile, Schedule & Bookings", description: "Create a tennis coach profile, publish your lesson prices and availability, and manage training requests with Tennect." },
    },
  },
} satisfies AudienceContent;
