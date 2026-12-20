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
      metadata: {
        title: "Find a Tennis Partner Near You | Tennect",
        description: "Find a hitting partner at your level on Tennect. Compare availability, choose a nearby court, arrange a match and keep score as you play.",
      },
    },
    coaches: {
      label: "Coaches",
      invitation: "Show your work, set your schedule and receive lesson requests.",
      title: ["Connect with Players.", "Let Them Book Training", "Sessions with You."],
      lead: "Give players a place to discover your coaching, see when you’re free and request a lesson. Keep your schedule in the same app.",
      explore: "Explore coach features",
      previewAlt: "Tennect coach profile showing lesson prices, locations and certifications",
      cta: { kicker: "For coaches", title: "Make it easier for players to find you.", copy: "Download Tennect and create your coach profile in the app.", button: "Download Tennect" },
      metadata: {
        title: "Scheduling App for Tennis Coaches | Tennect",
        description: "Publish your rates and available times on Tennect. Manage private and group tennis lessons, respond to booking requests and add players without the app.",
      },
    },
  },
} satisfies AudienceContent;
