import type { SiteContent } from "./types";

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
    nextSlide: "Next slide",
    previousSlide: "Previous slide",
    slide: "Slide",
    slideOf: "of",
  },
  nav: {
    features: "Features",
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
    players: {
      kicker: "Players",
      title: "From first invite to final score.",
      copy: "Who’s free for a hit this weekend? See how to find a tennis partner, choose who can see your availability and check your ranking after a match.",
    },
    training: {
      kicker: "Tennis lessons",
      title: "Which coach suits you?",
      copy: "Just starting out? Look for someone who teaches beginners. If you already play, think about the shot you want to improve before comparing coaches and lesson times.",
    },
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
      eyebrow: "Player search",
      title: "Find a tennis partner",
      copy: "Look for nearby players at your level. Compare schedules and decide who can see when you’re free to play.",
      alt: "Tennect player search results showing each player’s city and playing level",
      details: [
        "Open Search, select Players and set your location and level.",
        "Want to play on clay or on a particular day? Add a surface or date filter.",
        "Check a player’s profile for times you both have free, if they share their availability.",
      ],
    },
    courts: {
      eyebrow: "Tennis courts",
      title: "Choose where to play",
      copy: "Find a court on the map that works for both of you. Check ratings, opening hours and club contact details.",
      alt: "Nearby courts with distances, ratings and a shortcut to the map",
      details: [
        "Select Courts in Search and open the map.",
        "Check the court address and any listed opening hours.",
        "Book directly with the club. Save favourite courts in Tennect for next time.",
      ],
    },
    match: {
      eyebrow: "Match day",
      title: "Plan a match and keep score",
      copy: "Suggest a time and court. Once your opponent accepts, keep score as you play and save the final result.",
      alt: "Match preview with two players, start time, court surface and a pending request",
      details: [
        "Send a match request from the player’s profile with a suggested time and court.",
        "Check the match preview. A pending request means the match isn’t confirmed yet.",
        "After the last point, confirm the result and review the match in your history.",
      ],
    },
    progress: {
      eyebrow: "Rankings and news",
      title: "Track your progress",
      copy: "See where you stand among players at your level. Follow matches and community posts in the news feed.",
      alt: "Tennect leaderboard showing your current position and the My Level filter",
      details: [
        "Open Ranking to see your position and the total number of players.",
        "Switch between city, country and global rankings.",
        "Turn on My Level to compare yourself with players at your level.",
      ],
    },
    coaches: {
      eyebrow: "Coach search",
      title: "Find a coach nearby",
      copy: "Narrow your search by city, playing level, language and budget. Compare lesson prices in the results.",
      alt: "The Coaches tab in Tennect search with locations and lesson prices",
      details: [
        "From your player account, open Search and choose Coaches.",
        "Set your location and playing level. Add a language or price range if needed.",
        "Open the profiles of coaches who match your search.",
      ],
    },
    profile: {
      eyebrow: "Coach profile",
      title: "Get to know your coach",
      copy: "Check their experience, qualifications and training locations. See which playing levels they teach.",
      alt: "Tennect coach profile with experience, languages, training locations and certifications",
      details: [
        "See whether the coach works with beginners or more experienced players.",
        "Review their listed certifications and the languages they teach in.",
        "Find their court on the map and check whether they travel to other locations.",
      ],
    },
    formats: {
      eyebrow: "Lesson types",
      title: "One-to-one or in a group?",
      copy: "A private lesson gives you time to focus on your serve. To practise with others, look for group lessons or hitting sessions.",
      alt: "A coach’s training options: individual lessons, group lessons and sparring",
      details: [
        "Check the coach’s profile to see which formats they offer.",
        "Compare prices and check whether the court fee is included.",
        "For a group lesson, add the other players to your request.",
      ],
    },
    request: {
      eyebrow: "Request and confirmation",
      title: "Request a lesson",
      copy: "Pick an available time and tell the coach what you want to work on. Your lesson is booked once the coach accepts.",
      alt: "Available days, time slots and courts on the coach’s profile",
      details: [
        "Open the coach’s schedule and pick an available day and time.",
        "Choose a lesson type and court, check the price and tap Send Request.",
        "Check the schedule for the coach’s reply. Sending a request doesn’t reserve a court.",
      ],
    },
  },
  featureSlides: {
    availability: {
      title: "Set your availability",
      alt: "Player profile with a weekly calendar of available times",
      details: [
        "Open the play availability calendar on your profile.",
        "Choose a day when you’re free for a match.",
        "Decide whether to allow requests outside the times you’ve selected.",
      ],
    },
    edit: {
      title: "Choose a time of day",
      alt: "Morning, afternoon and evening availability with weekly repeat options",
      details: [
        "Select morning, afternoon or evening for your chosen date.",
        "Turn on weekly repeats for your regular playing times.",
        "Playing outdoors? Check the forecast for that time.",
      ],
    },
    privacy: {
      title: "Who sees when you’re free?",
      alt: "Tennect privacy settings with three options for sharing your availability",
      options: ["Everyone", "Connections", "Private"],
      details: [
        "Everyone: all players can see your availability.",
        "Connections: only players you’ve connected with can see it.",
        "Private: only you can see your available times.",
      ],
    },
    news: {
      title: "Follow tennis news",
      alt: "Match preview in the news feed showing players, start time and court surface",
      details: [
        "In News, choose Matches to see previews and results.",
        "Check who’s playing, where and on which surface.",
        "Open Posts for photos and tips from the community.",
      ],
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
        page: "players",
        question: "How can I find tennis players near me?",
        answer:
          "Tennect lets you search for players by location, playing level, preferred court surface and availability, making it easier to find a compatible tennis partner nearby.",
      },
      {
        page: "training",
        question: "How do I find a coach and request a lesson?",
        answer:
          "Choose Coaches in Search. Open a coach’s profile to see their lesson formats, rates, locations and availability. Pick an open slot and send a request. The lesson is confirmed when the coach accepts it.",
      },
      {
        page: "players",
        question: "Can I use Tennect to find tennis courts?",
        answer:
          "Yes. Search nearby tennis courts in a list or on a map, view ratings and opening hours, save favourites and open the court’s contact or location details.",
      },
      {
        page: "players",
        question: "Can I organise and score a tennis match in the app?",
        answer:
          "Yes. Tennect supports match and training requests, scheduling, confirmation, live scoring, result verification, match history and performance statistics.",
      },
      {
        page: "coaches",
        question: "How do I create a coach profile?",
        answer:
          "Choose the coach role when you sign up, or add a coach profile in the settings of your existing account. Your profile can show your experience, certifications, lesson formats, courts and rates. You can keep a player profile on the same account.",
      },
      {
        page: "coaches",
        question: "How do I set my availability and respond to lesson requests?",
        answer:
          "In Schedule, set your working days, time windows, courts and slot length. When a player requests a slot, it appears in your notifications and schedule, where you can confirm or decline it.",
      },
      {
        page: "coaches",
        question: "Can I schedule a lesson for someone who doesn’t use Tennect?",
        answer:
          "Yes. Enter their name and add the lesson to your schedule manually. They don’t need an account. You can send an in-app invitation to players who already use Tennect.",
      },
      {
        page: "home",
        question: "Is Tennect only for advanced players?",
        answer:
          "No. If you’re just starting, you can find a coach for your first lessons. If you already play, filters help you find a partner at a suitable level.",
      },
      {
        page: "home",
        question: "Which languages does Tennect support?",
        answer:
          "This website is currently available in English, Serbian and Russian, while the Tennect app includes 23 interface languages.",
      },
      {
        page: "home",
        question: "Is Tennect free?",
        answer:
          "Tennect is free to download. You can create a profile, find players and look up courts. The app shows what’s included in Tennect Pro for players and Coach Pro for coaches, along with pricing and subscription terms before you buy.",
      },
      {
        page: "home",
        question: "Does Tennect book a tennis court?",
        answer:
          "Not directly. Tennect helps you discover courts and check their location, ratings, opening hours and contact details. Court bookings are currently arranged directly with the club or court operator.",
      },
      {
        page: "players",
        question: "How is a player’s level determined?",
        answer:
          "Your starting level is based on a short self-assessment during registration. It then changes automatically through recorded matches and training sessions. The more consistently you play and log your activity, the sooner the system can recognise and reflect your progress.",
      },
      {
        page: "home",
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
