import type { FeatureContent, SiteContent } from "./types";

const coachDiscovery = {
  eyebrow: "Coach search",
  title: "Find a coach and request a lesson",
  copy: "Find coaches near you, compare individual and group lesson prices, and request an available time.",
  alt: "Coaches tab in Tennect search with coach profiles and lesson prices",
  action: "Explore coach search",
  details: [
    "Filter by location, budget, teaching level, lesson format and language.",
    "Open a coach’s profile to check their experience, lesson prices and training locations.",
    "If the coach has shared available times, choose one and send a training request.",
  ],
} satisfies FeatureContent;

export const en: SiteContent = {
  htmlLang: "en",
  localeLabel: "EN",
  languageNames: { en: "English", sr: "Srpski", ru: "Русский" },
  aria: {
    home: "Tennect home",
    primaryNav: "Primary navigation",
    mobileNav: "Mobile navigation",
    openNav: "Open navigation",
    selectLanguage: "Select language",
    profilePreview: "Tennect player profile and availability screen",
    features: "Tennect features",
    seoUses: "Ways to use Tennect",
    legalNav: "Legal and contact links",
    backToTop: "Back to top",
    closeFeature: "Close feature details",
    nextSlide: "Next instruction",
    previousSlide: "Previous instruction",
    slide: "Slide",
    slideOf: "of",
  },
  nav: {
    features: "Features",
    howItWorks: "How it works",
    insideApp: "Inside the app",
    faq: "FAQ",
    download: "Download Tennect",
    menu: "Menu",
  },
  hero: {
    eyebrow: "Your tennis community",
    title: ["Your next", "tennis match", "starts here."],
    copy:
      "Find players at your level, discover nearby courts and organise every match in one place.",
    download: "Download",
    explore: "See how it works",
    appStoreBadgeAlt: "Download Tennect on the App Store",
    googlePlayBadgeAlt: "Download Tennect on Google Play",
    notes: ["Built for every level", "Available in 23 languages", "One connected game"],
    imageAlt:
      "Tennect player profile with availability schedule and preferred court surfaces",
  },
  intro: {
    kicker: "Tennis, connected.",
    title: "Everything you need to get on court.",
    copy:
      "Tennect turns the scattered parts of amateur tennis into one clear experience—from finding a hitting partner to confirming the final score.",
  },
  community: {
    kicker: "Tennect is already on court",
    title: "The community is growing, city by city.",
    copy:
      "Players are already connecting in cities across the region. Select a city to see where Tennect is active.",
    mapLabel: "Map of cities where the Tennect community is active",
    cityListLabel: "Active Tennect cities",
    activeCity: "Tennect is active in this city",
    cta: "Find players in the app",
    statLabels: { players: "players", cities: "active cities", community: "connected community" },
    cityNames: {
      belgrade: "Belgrade",
      noviSad: "Novi Sad",
      jagodina: "Jagodina",
      kragujevac: "Kragujevac",
      nis: "Niš",
      podgorica: "Podgorica",
      bar: "Bar",
      niksic: "Nikšić",
      banjaLuka: "Banja Luka",
      sarajevo: "Sarajevo",
    },
  },
  featureDialog: {
    kicker: "Tennect feature",
    openLabel: "Details",
  },
  features: {
    players: {
      eyebrow: "Player finder",
      title: "Find tennis players near you",
      copy:
        "Search by city, skill level, preferred surface and availability. Discover the right tennis partner without endless group chats.",
      alt: "Players tab in Tennect search with player profiles and skill levels",
      action: "Explore player finder",
      details: [
        "Filter nearby players by city, distance, level, preferred surface and availability.",
        "Review tennis profiles and compare the details that matter before sending a request.",
        "Connect directly with a compatible player and move from search to a real match.",
      ],
    },
    coaches: coachDiscovery,
    courts: {
      eyebrow: "Court discovery",
      title: "Explore nearby tennis courts",
      copy:
        "See courts on a map, check ratings, opening hours and contact details, then choose where your next match happens.",
      alt: "Courts tab in Tennect search with nearby courts and map access",
      action: "Explore court discovery",
      details: [
        "Browse nearby courts in a clear list or explore them visually on the map.",
        "Check ratings, opening hours, address and contact information in one place.",
        "Save useful courts and open their location when it is time to play.",
      ],
    },
    match: {
      eyebrow: "Match day",
      title: "Schedule, play and score",
      copy:
        "Send a match or training request, confirm the time and court, keep score and build a complete history of your tennis.",
      alt: "Tennect News post: Ethan Collins beat Ana Petrović 6–3, 6–4.",
      action: "Explore match day",
      details: [
        "Send match or training requests with a suggested time, court and format.",
        "Keep both players aligned with clear confirmations and match details.",
        "Record the score, verify the result and build your statistics and match history.",
      ],
    },
  },
  steps: {
    kicker: "From “want to play” to match point",
    title: "Three steps. One better tennis routine.",
    items: [
      {
        title: "Build your tennis profile",
        copy:
          "Add your level, city, availability and favourite court surfaces.",
      },
      {
        title: "Find the right player and court",
        copy:
          "Search nearby players, compare preferences and choose a local court.",
      },
      {
        title: "Play, score and improve",
        copy:
          "Confirm the match, record the score and turn every game into useful progress.",
      },
    ],
  },
  gallery: {
    kicker: "Inside Tennect",
    title: "One app for your whole tennis life.",
    swipe: "Swipe to explore the experience →",
    items: {
      availability: {
        label: "Set availability",
        alt: "Tennect player profile with the Play availability calendar and request settings",
        action: "Explore availability",
        copy:
          "Show other players when you can play and choose when they can send you a request.",
        details: [
          "Choose the days and times when you are usually available for tennis.",
          "Set whether other players can send requests outside your preferred times.",
          "Update your availability whenever your weekly routine changes.",
        ],
        walkthrough: {
          title: "Choose a date and time",
          alt: "Tennect daily availability editor with time periods, weekly repetition and weather forecast",
          details: [
            "Tap any date in the availability calendar to open the daily availability screen.",
            "Tap Morning, Afternoon or Evening to mark the periods when you are available to play.",
            "Turn on Repeat weekly for any selected period you want to repeat every week.",
            "Check the weather forecast for the selected date and period before planning your game.",
          ],
          privacy: {
            title: "Choose who sees your availability",
            alt: "Tennect privacy settings with Everyone, Connections and Private visibility options",
            details: [
              "Open Privacy Settings to control who can see your tennis availability.",
              "Choose Everyone when you want all players to see when you are available.",
              "Choose Connections so only players you are connected with can see it.",
              "Choose Private when you do not want anyone else to see your availability.",
            ],
            options: ["Everyone", "Connections", "Private"],
          },
        },
      },
      matches: {
        label: "Manage matches",
        alt: "Tennect match preview with player profiles, time, court surface and pending status",
        action: "Explore match management",
        copy:
          "Check who you’re playing, where to meet and whether the match is confirmed.",
        details: [
          "See the opponent, date, time, court and match status at a glance.",
          "Respond to new requests and follow upcoming confirmed matches.",
          "Return to completed matches when you want to review your tennis history.",
        ],
      },
      courts: {
        label: "Discover courts",
        alt: "Search results for tennis courts in Tennect",
        action: "Explore court search",
        copy:
          "Save your favourite courts so you can find them quickly when planning your next match.",
        details: [
          "Search nearby courts and compare useful information in a clear list.",
          "Check ratings, opening hours, contact details and location.",
          "Save favourites so reliable courts are easy to find again.",
        ],
      },
      coaches: {
        ...coachDiscovery,
        label: "Find a coach",
        copy: "Check each coach’s experience, certifications and the playing levels they teach.",
      },
      ranking: {
        label: "Climb rankings",
        alt: "Global tennis player rankings in Tennect",
        action: "Explore rankings",
        copy:
          "See where you stand and follow your progress across city, country and global rankings.",
        details: [
          "Switch between city, country and global ranking views.",
          "Track your current position, level and ranking progress.",
          "Let verified match results build a clearer picture of your improvement.",
        ],
      },
      news: {
        label: "Follow tennis news",
        alt: "Tennis news and community match feed in Tennect",
        action: "Explore tennis news",
        copy:
          "Stay connected to tennis through relevant news and activity from the Tennect community.",
        details: [
          "Browse tennis stories without leaving your everyday playing app.",
          "Follow updates connected to players, matches and the wider community.",
          "Move naturally between reading, connecting and organising your next game.",
        ],
      },
    },
  },
  seo: {
    kicker: "Made for players, not spectators",
    title: "A smarter way to play more tennis.",
    copy:
      "Whether you are looking for a tennis partner, a nearby court, a practice session or your next competitive match, Tennect keeps the people, places and progress together.",
    keywords: [
      "Find tennis partners",
      "Discover tennis courts",
      "Schedule matches",
      "Track tennis scores",
      "Compare rankings",
      "Follow tennis news",
    ],
  },
  faq: {
    kicker: "Frequently asked questions",
    title: "For players and coaches.",
    ask: "Ask us anything",
    items: [
      {
        question: "How can I find tennis players near me?",
        answer:
          "Tennect lets you search for players by location, playing level, preferred court surface and availability, making it easier to find a compatible tennis partner nearby.",
      },
      {
        question: "How do I find a coach and request a lesson?",
        answer:
          "Choose Coaches in Search. Open a coach’s profile to see their lesson formats, rates, locations and availability. Pick an open slot and send a request. The lesson is confirmed when the coach accepts it.",
      },
      {
        question: "Can I use Tennect to find tennis courts?",
        answer:
          "Yes. Search nearby tennis courts in a list or on a map, view ratings and opening hours, save favourites and open the court’s contact or location details.",
      },
      {
        question: "Can I organise and score a tennis match in the app?",
        answer:
          "Yes. Tennect supports match and training requests, scheduling, confirmation, live scoring, result verification, match history and performance statistics.",
      },
      {
        question: "How do I create a coach profile?",
        answer:
          "Choose the coach role when you sign up, or add a coach profile in the settings of your existing account. Your profile can show your experience, certifications, lesson formats, courts and rates. You can keep a player profile on the same account.",
      },
      {
        question: "How do I set my availability and respond to lesson requests?",
        answer:
          "In Schedule, set your working days, time windows, courts and slot length. When a player requests a slot, it appears in your notifications and schedule, where you can confirm or decline it.",
      },
      {
        question: "Can I schedule a lesson for someone who doesn’t use Tennect?",
        answer:
          "Yes. Enter their name and add the lesson to your schedule manually. They don’t need an account. You can send an in-app invitation to players who already use Tennect.",
      },
      {
        question: "Is Tennect only for advanced players?",
        answer:
          "No. If you’re just starting, you can find a coach for your first lessons. If you already play, filters help you find a partner at a suitable level.",
      },
      {
        question: "Which languages does Tennect support?",
        answer:
          "This website is currently available in English, Serbian and Russian, while the Tennect app includes 23 interface languages.",
      },
      {
        question: "Is Tennect free?",
        answer:
          "Tennect is free to download. You can create a profile, find players and look up courts. The app shows what’s included in Tennect Pro for players and Coach Pro for coaches, along with pricing and subscription terms before you buy.",
      },
      {
        question: "Does Tennect book a tennis court?",
        answer:
          "Not directly. Tennect helps you discover courts and check their location, ratings, opening hours and contact details. Court bookings are currently arranged directly with the club or court operator.",
      },
      {
        question: "How is a player’s level determined?",
        answer:
          "Your starting level is based on a short self-assessment during registration. It then changes automatically through recorded matches and training sessions. The more consistently you play and log your activity, the sooner the system can recognise and reflect your progress.",
      },
      {
        question: "Which devices support Tennect?",
        answer:
          "Tennect is available for iPhone and requires iOS 18.6 or later. It is also available for Android devices through Google Play.",
      },
    ],
  },
  finalCta: {
    kicker: "One tennis community",
    title: "See you on court.",
    copy:
      "Download Tennect to play, find a coach or manage your own training sessions.",
    button: "Download Tennect",
  },
  footer: {
    tagline: "Find your perfect match.",
    contact: "Contact",
    privacy: "Privacy",
    terms: "Terms",
  },
  metadata: {
    title: "Tennis App to Find Players, Coaches & Courts | Tennect",
    description:
      "Find tennis players, coaches and courts near you. Arrange a match or request a lesson. Coaches can manage their schedules and bookings in Tennect.",
    ogTitle: "Tennect — For tennis players and coaches",
    ogDescription:
      "Find a partner or court, arrange a lesson, or bring your coaching to more players.",
    ogAlt: "Tennect — Your next tennis match starts here",
  },
  schema: {
    description:
      "A tennis community app for finding players, coaches and courts, organising matches, and managing lesson requests.",
    features: {
      playerDiscovery: "Find tennis players near you",
      courtDiscovery: "Discover nearby tennis courts",
      matchOrganization: "Schedule tennis matches and training",
      liveScoring: "Track live tennis scores and match history",
      rankings: "Compare statistics and rankings",
      news: "Read tennis news and community updates",
      coaches: "Find tennis coaches, request lessons and manage coaching availability",
    },
  },
};
