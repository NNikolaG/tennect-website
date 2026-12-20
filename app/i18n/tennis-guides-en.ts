import type { TennisGuidesContent } from "./tennis-guides";

export const enTennisGuides = {
  common: {
    title: "Short guides. More tennis.", players: "For players and beginners", coaches: "For coaches",
    read: "Read the guide", explore: "See the steps", breadcrumb: "Breadcrumb",
    steps: "Step by step.", faq: "Good to know.", related: "Keep exploring.",
    downloadKicker: "Your next step is on court", screenNav: "App screens",
  },
  guides: {
    findPartner: {
      title: "How to find a tennis partner at your level",
      label: "Find a tennis partner",
      summary: "Find a tennis partner on Tennect: assess your level, filter players by location and availability, and send a match request.",
      lead: "A good match starts with a player who suits your game. Compare playing levels, locations and free time, then arrange a session without endless group messages.",
      steps: [
        { title: "Start with your playing level", copy: "Complete your player profile and level assessment. This gives other players a clearer picture of your game and helps you look for partners with similar experience." },
        { title: "Narrow your player search", copy: "In Search, choose Players and open the filters. Select a level and location, then refine the results by surface, dates and availability if needed." },
        { title: "Compare profiles and availability", copy: "Open a player’s profile and review their displayed level and playing details. Check whether your times and locations fit; the information you can see depends on their privacy settings." },
        { title: "Suggest a match", copy: "Send a match request from the profile and review the proposed time and court. Follow the response and agree on the details before arriving. The match preview brings the players, time and status together." },
      ],
      note: "A similar level is a starting point, not a guarantee of a close match. Your assessment and a conversation with your partner matter more than a profile badge alone.",
      hero: { caption: "Search → Players", alt: "Original Tennect iOS player search showing playing levels and locations" },
      evidence: {
        title: "Keep your match details in view.",
        copy: "The match preview shows your opponent, time, court and status. A pending request means the match has not been confirmed yet.",
        screens: [{ caption: "Match preview · players, time and status", alt: "Original Tennect iOS match preview with two players and a pending request" }],
      },
      faq: [
        { question: "Why can’t I send a match request?", answer: "Both players need a completed level assessment. Sending requests also depends on access to that feature on your account; follow the explanation shown in the app." },
        { question: "What if no players match all my filters?", answer: "Broaden the location or adjust dates, availability and surface. Search returns profiles based on your chosen criteria; it does not assign an opponent automatically." },
      ],
      featureLink: "Explore player search",
      cta: { title: "Find a partner. Get on court.", copy: "Download Tennect, complete your profile and look for players for your next match." },
    },
    findCoach: {
      title: "How to choose a tennis coach",
      label: "Choose a coach",
      summary: "Looking for beginner tennis lessons? Check each coach’s experience, compare private and group lesson prices and ask whether court fees are included.",
      lead: "Choose a coach for your goals: your first strokes, a more reliable serve or better match play. Compare what coaches offer on Tennect before requesting a time.",
      steps: [
        { title: "Decide what you want to work on", copy: "Think about your level, goals and the time you can commit. In Search, choose Coaches and filter by location, budget, player level and language." },
        { title: "Review experience and qualifications", copy: "Compare the experience, listed certifications, languages and player levels on each profile. Look for information that fits your needs, especially if you are just starting out." },
        { title: "Compare format, price and court", copy: "Check whether the coach offers individual or group training, the price and where sessions take place. See whether the court is included. Clarify anything that is not listed before training." },
        { title: "Check whether your schedules fit", copy: "Look at the times the coach has opened in their availability tab. Choose a coach whose location, format and schedule fit your routine. For the next step, read the guide to booking your first lesson." },
      ],
      note: "Profile details are supplied by the coach. Consider their experience, approach and your goals together, rather than choosing on price or a certificate title alone.",
      hero: { caption: "Search → Coaches", alt: "Original Tennect iOS coach search showing locations and individual and group lesson prices" },
      evidence: {
        title: "Your selected coaches, close at hand.",
        copy: "Your player profile includes My coaches. For a coach on that list, Book training opens their available times; it does not confirm a lesson automatically.",
        screens: [{ caption: "Player profile → My coaches", alt: "Original Tennect iOS player profile with the My coaches section" }],
      },
      faq: [
        { question: "Can I find a coach as a beginner?", answer: "Yes. Select your level in the filters and check which players the coach works with. Before training, explain what you already know and what you want to learn." },
        { question: "Should I compare prices alone?", answer: "Consider format, location, language and experience with your level too. Check whether the court is included so you understand the total agreed cost." },
      ],
      featureLink: "Explore coach search",
      cta: { title: "Find the right coach for you.", copy: "Download Tennect and compare coaches for your goals and schedule." },
    },
    firstLesson: {
      title: "How to book your first tennis lesson with Tennect",
      label: "Your first lesson",
      summary: "Pick a time for your first tennis lesson in Tennect. Check the court and price, send your request and wait for your coach to confirm.",
      lead: "Already chosen a coach? Your next step is a request for a specific time. Here is what to check before sending it and how to know your session is confirmed.",
      steps: [
        { title: "Open your chosen coach’s profile", copy: "Sign in and use an active player profile in player mode, not coach mode. In Search, choose Coaches, find the profile and review the lesson price, format and location." },
        { title: "Pick a day and an available time", copy: "Open the availability tab on the coach’s profile. Select a day and one of the offered time slots. If none suits you, check other dates or another coach." },
        { title: "Review your request", copy: "Choose an offered format and court if several are available. For a group lesson, add the participants. Review the price and whether it includes the court; use the note to share your goals for the first session." },
        { title: "Send the request and follow the response", copy: "Tap Send request. Follow its status in the availability tab on the coach’s profile. Your training is confirmed only once the coach accepts; sending a request alone is not confirmation." },
      ],
      note: "A training request does not automatically reserve a court or take payment. Wait for the coach’s confirmation and clarify the price and location before arriving.",
      hero: { caption: "Search → Coaches · open your chosen profile", alt: "Original Tennect iOS search screen used to open a coach’s profile" },
      evidence: {
        title: "A shortcut for your next lesson.",
        copy: "If a coach is in My coaches, tap Book training on your player profile. Their available times open so you can choose a slot and send a new request.",
        screens: [{ caption: "Player profile → My coaches → Book training", alt: "Original Tennect iOS player profile with the Book training shortcut in My coaches" }],
      },
      faq: [
        { question: "Is my lesson booked as soon as I send a request?", answer: "No. The request first waits for the coach’s response. Plan your visit once it is confirmed and the time, location and terms are clear." },
        { question: "What if the price or court is not listed?", answer: "Agree on those details with the coach before training. Do not assume court use is included in the price just because a court is shown with the time slot." },
      ],
      featureLink: "Explore finding a coach",
      cta: { title: "Take the first step towards training.", copy: "Download Tennect, choose a coach and request a time that works for you." },
    },
    coachSchedule: {
      title: "How coaches manage availability and lesson requests",
      label: "Your coaching schedule",
      summary: "Set your coaching schedule in Tennect. Choose working days and lesson lengths, respond to requests and add bookings for players without the app.",
      lead: "Publish when you work and keep requests and agreed sessions in one schedule. Players see the times you offer, while you decide which requests to accept.",
      steps: [
        { title: "Enable your working days", copy: "On your coach profile, open Schedule and tap Edit beside Working days. Select a day and enable it as a working day. Days you do not work do not offer slots to players." },
        { title: "Add periods and slot duration", copy: "Add the start and end of one or more periods for each working day and link the courts. Choose a slot duration of 30, 60 or 90 minutes. This setting applies across working days, not separately to each period. Save your changes." },
        { title: "Respond to player requests", copy: "Open a pending session in your schedule and review its time, format and court. Accept or decline the request. A pending request is not yet a confirmed lesson." },
        { title: "Add sessions you arrange yourself", copy: "Open a free slot. Send an invitation to a player with an account, who can respond in the app. For someone without an account, enter their name and location and save a manual session; add a price if needed." },
      ],
      note: "Working days and requests are managed in the schedule. Detailed statistics are a separate feature available with Coach Pro.",
      hero: { caption: "Schedule → Edit beside Working days", alt: "Original Tennect iOS coach schedule showing working days and the editing option" },
      evidence: {
        title: "From working days to accepted requests.",
        copy: "See the original screens for enabling working days, adding periods and responding to a player’s request.",
        screens: [
          { caption: "Edit working days", alt: "Original iOS screen where a coach enables working days" },
          { caption: "Add periods, courts and duration", alt: "Original iOS editor for coaching periods, courts and slot duration" },
          { caption: "Accept or decline a request", alt: "Original iOS lesson request screen with accept and decline actions" },
        ],
      },
      faq: [
        { question: "Can I add someone who does not have the app?", answer: "Yes. Manually enter the name and location for the agreed session. This does not create an account for the person; the session is recorded in your schedule." },
        { question: "Is my invitation to a player confirmed immediately?", answer: "An invitation to a Tennect player awaits their response. Distinguish pending invitations and requests from confirmed sessions and manual entries." },
      ],
      featureLink: "Explore coach availability and scheduling",
      cta: { title: "Your schedule. In one place.", copy: "Download Tennect, set up your coach profile and organise your next sessions." },
    },
  },
} satisfies TennisGuidesContent;
