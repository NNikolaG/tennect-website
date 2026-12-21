import type { CoachGuideCopy } from "./coach-guide";

export const srCoachGuide = {
  title: "Tvoj trenerski dan na Tennectu.",
  navLabel: "Alati za trenere",
  evidence: {
    titles: {
      profile: "Profil iz ugla igrača",
      availability: "Radni dani i slobodni termini",
      bookings: "Zahtevi, pozivi i ručni unos",
      statistics: "Popunjenost i potražnja",
      media: "Fotografije, video i objave",
    },
    note: "Otvori bilo koji ekran u punoj veličini.",
    open: "Otvori originalni ekran",
    close: "Zatvori pregled snimka ekrana",
    captions: {
      "public-overview": "Cene i lokacije treninga",
      "public-details": "Sertifikati, nivoi i vrste treninga",
      "public-slots": "Slobodni termini",
      schedule: "Nedeljni raspored",
      workdays: "Izbor radnih dana",
      periods: "Termini i tereni",
      requests: "Zahtev igrača",
      invite: "Poziv igraču",
      manual: "Ručni unos",
      stats: "Mesečni pregled",
      demand: "Iznosi i potražnja",
      "media-photos": "Fotografije",
      "media-videos": "Klipovi",
      news: "Objave",
    },
  },
  profile: {
    nav: "Profil",
    title: "Pokaži šta nudiš i gde treniraš.",
    copy: "Igrač na tvom profilu vidi iskustvo, jezike, sertifikate i nivoe sa kojima radiš. Može da uporedi cene individualnih i grupnih treninga, pogleda terene i izabere slobodan termin.",
  },
  availability: {
    nav: "Raspored",
    title: "Tvoj raspored. Tvoja pravila.",
    copy: "Odredi radne dane, terene i trajanje treninga: 30, 60 ili 90 minuta. Igrači vide slobodne termine koje ponudiš i mogu da pošalju zahtev za trening.",
    guideLink: "Kako da podesim raspored?",
  },
  bookings: {
    nav: "Zakazivanje",
    title: "Tri načina da zakažeš trening.",
    copy: "Prihvati ili odbij zahtev igrača, pošalji poziv preko Tennecta ili ručno upiši termin za osobu bez aplikacije. Sve treninge vidiš u istom rasporedu.",
  },
  statistics: {
    nav: "Statistika",
    title: "Vidi kada su termini najtraženiji.",
    copy: "Prati popunjenost po danima i satima, broj igrača i sate održanih treninga. Pregledaj iznose po valuti. Tennect beleži iznose, ali ne naplaćuje treninge.",
    access: "Detaljna statistika dostupna je uz Coach Pro.",
  },
  media: {
    nav: "Mediji i objave",
    title: "Pokaži kako izgleda trening.",
    copy: "Dodaj fotografije i kratke klipove na profil. U Vestima podeli sa igračima šta ste vežbali i na čemu ćete raditi sledeći put.",
    galleryTitle: "Sa terena",
    photoAlt: "Trenerka posmatra završetak udarca tokom rada na forhendu.",
    clips: {
      service: "Izbačaj lopte za servis",
      footwork: "Rad nogu između čunjeva",
    },
    news: {
      label: "Vesti → Objave",
      title: "Sa današnjeg treninga na šljaci",
      copy: "Vežbali smo ranu pripremu za forhend, pa dodali pripremni poskok i povratak na osnovnu liniju.",
    },
  },
} satisfies CoachGuideCopy;
