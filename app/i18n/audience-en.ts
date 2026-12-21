import type { AudienceContent } from "./audience-content";

export const enAudience = {
  skip: "Skip to content",
  playerSearchAlt: "The Tennect app’s player search screen",
  home: {
    title: "Play. Coach. Connect.",
    lead: "Tennect is a tennis app that helps you find a hitting partner, book a lesson or manage your coaching schedule.",
    community: "Community",
    about: {
      label: "About us",
      title: "The tennis community in one place.",
      mission: "Our mission",
      copy: "We want everyone who loves tennis to have someone to play with. That’s why we bring recreational players, coaches and people picking up a racket for the first time together.",
    },
  },
  pages: {
    players: {
      label: "Players",
      choice: "I want to play",
      invitation: "Find a partner and set up a match.",
      title: "More time on court.",
      lead: "Find a hitting partner at your level, choose a nearby court and arrange a match when you’re both free.",
      explore: "Explore player features",
      previewAlt: "A match result with set scores in the Tennect news feed",
      cta: { kicker: "For players", title: "Ready for your next match?", copy: "Share your availability and invite someone to play.", button: "Download Tennect" },
      metadata: {
        title: "Find a Tennis Partner Near You | Tennect",
        description: "Find a hitting partner at your level on Tennect. Compare availability, choose a nearby court, arrange a match and keep score as you play.",
      },
    },
    training: {
      label: "Lessons",
      choice: "I need a coach",
      invitation: "Find a coach and book a lesson.",
      title: "Find a coach. Improve your game.",
      lead: "Find a tennis coach who fits your level, goals and schedule.",
      explore: "How lessons work",
      previewAlt: "Book training shortcut under My coaches on a player’s profile",
      cta: { kicker: "Lessons", title: "Ready for a lesson?", copy: "Choose a coach and request a time that works for you.", button: "Download Tennect" },
      metadata: {
        title: "Tennis Lessons: Find a Coach and Book a Session | Tennect",
        description: "Find a tennis coach nearby. Compare rates for private and group lessons, check locations and availability, then request a session on Tennect.",
      },
    },
    coaches: {
      label: "For coaches",
      choice: "I’m a coach",
      invitation: "Showcase your work and manage your schedule.",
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
