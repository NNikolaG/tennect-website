import type { FeatureContent, SiteContent } from "./types";

const coachDiscovery = {
  eyebrow: "Pretraga trenera",
  title: "Pronađi trenera i zatraži termin",
  copy: "Pronađi trenere u blizini, uporedi cene individualnih i grupnih treninga i pošalji zahtev za termin.",
  alt: "Kartica Treneri u Tennect pretrazi sa profilima i cenama treninga",
  action: "Istraži pretragu trenera",
  details: [
    "Suzi pretragu prema lokaciji, budžetu, nivou igre, formatu treninga i jeziku.",
    "Otvori profil trenera i pogledaj iskustvo, cene i lokacije treninga.",
    "Ako je trener objavio slobodne termine, izaberi vreme koje ti odgovara i pošalji zahtev za trening.",
  ],
} satisfies FeatureContent;

export const sr: SiteContent = {
  htmlLang: "sr-Latn",
  localeLabel: "SR",
  languageNames: { en: "English", sr: "Srpski", ru: "Русский" },
  aria: {
    home: "Početna stranica Tennect",
    primaryNav: "Glavna navigacija",
    mobileNav: "Mobilna navigacija",
    openNav: "Otvori navigaciju",
    selectLanguage: "Izaberi jezik",
    profilePreview: "Prikaz Tennect profila i dostupnosti",
    features: "Tennect funkcije",
    seoUses: "Načini korišćenja Tennect aplikacije",
    legalNav: "Pravni dokumenti i kontakt",
    backToTop: "Nazad na vrh",
    closeFeature: "Zatvori detalje funkcije",
    nextSlide: "Sledeće uputstvo",
    previousSlide: "Prethodno uputstvo",
    slide: "Slajd",
    slideOf: "od",
  },
  nav: {
    features: "Funkcije",
    howItWorks: "Kako funkcioniše",
    insideApp: "U aplikaciji",
    faq: "Česta pitanja",
    download: "Preuzmi Tennect",
    menu: "Meni",
  },
  hero: {
    eyebrow: "Tvoja teniska zajednica",
    title: ["Sledeći", "teniski meč", "počinje ovde."],
    copy:
      "Pronađi igrače svog nivoa, otkrij terene u blizini i organizuj svaki meč na jednom mestu.",
    download: "Preuzmi",
    explore: "Pogledaj funkcije",
    appStoreBadgeAlt: "Preuzmi Tennect u App Store-u",
    googlePlayBadgeAlt: "Preuzmi Tennect na Google Play-u",
    notes: ["Za svaki nivo", "Dostupno na 23 jezika", "Jedna povezana igra"],
    imageAlt:
      "Tennect profil igrača sa rasporedom dostupnosti i omiljenim podlogama",
  },
  intro: {
    kicker: "Tenis, povezan.",
    title: "Sve što ti treba da izađeš na teren.",
    copy:
      "Tennect spaja sve delove rekreativnog tenisa u jedno jasno iskustvo—od pronalaženja partnera za igru do potvrde konačnog rezultata.",
  },
  community: {
    kicker: "Tennect je već na terenu",
    title: "Zajednica raste, grad po grad.",
    copy:
      "Igrači se već povezuju u gradovima širom regiona. Izaberi grad i pogledaj gde je Tennect aktivan.",
    mapLabel: "Mapa gradova u kojima je Tennect zajednica aktivna",
    cityListLabel: "Gradovi u kojima je Tennect aktivan",
    activeCity: "Tennect je prisutan u ovom gradu",
    cta: "Pronađi igrače u aplikaciji",
    statLabels: { players: "igrača", cities: "aktivnih gradova", community: "povezana zajednica" },
    cityNames: {
      belgrade: "Beograd",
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
    kicker: "Tennect funkcija",
    openLabel: "Detalji",
  },
  features: {
    players: {
      eyebrow: "Pretraga igrača",
      title: "Pronađi tenisere u blizini",
      copy:
        "Pretražuj po gradu, nivou igre, omiljenoj podlozi i dostupnosti. Pronađi odgovarajućeg partnera bez beskrajnih grupnih poruka.",
      alt: "Kartica Igrači u Tennect pretrazi sa profilima i nivoima igre",
      action: "Istraži pretragu igrača",
      details: [
        "Filtriraj igrače u blizini po gradu, udaljenosti, nivou, omiljenoj podlozi i dostupnosti.",
        "Pregledaj teniske profile i uporedi važne detalje pre slanja zahteva.",
        "Poveži se sa odgovarajućim igračem i brzo pređi od pretrage do pravog meča.",
      ],
    },
    coaches: coachDiscovery,
    courts: {
      eyebrow: "Pronalaženje terena",
      title: "Otkrij teniske terene u blizini",
      copy:
        "Pogledaj terene na mapi, ocene, radno vreme i kontakt podatke, pa izaberi gde će se odigrati sledeći meč.",
      alt: "Kartica Tereni u Tennect pretrazi sa listom terena u blizini i pristupom mapi",
      action: "Istraži pronalaženje terena",
      details: [
        "Pregledaj terene u blizini kroz jasnu listu ili ih pronađi direktno na mapi.",
        "Proveri ocene, radno vreme, adresu i kontakt podatke na jednom mestu.",
        "Sačuvaj omiljene terene i otvori njihovu lokaciju kada je vreme za igru.",
      ],
    },
    match: {
      eyebrow: "Dan meča",
      title: "Zakaži, igraj i beleži rezultat",
      copy:
        "Pošalji zahtev za meč ili trening, potvrdi vreme i teren, vodi rezultat i izgradi kompletnu istoriju svoje igre.",
      alt: "Objava u Tennect vestima: Ethan Collins pobedio je Anu Petrović 6:3, 6:4.",
      action: "Istraži organizaciju meča",
      details: [
        "Pošalji zahtev za meč ili trening sa predlogom vremena, terena i formata.",
        "Jasne potvrde i detalji meča pomažu da oba igrača imaju iste informacije.",
        "Zabeleži rezultat, potvrdi ishod i gradi statistiku i istoriju svojih mečeva.",
      ],
    },
  },
  steps: {
    kicker: "Od želje za igrom do meč lopte",
    title: "Tri koraka. Bolja teniska rutina.",
    items: [
      {
        title: "Napravi teniski profil",
        copy: "Dodaj nivo igre, grad, dostupnost i omiljene podloge.",
      },
      {
        title: "Pronađi pravog igrača i teren",
        copy:
          "Pretraži igrače u blizini, uporedi nivo igre, dostupnost i omiljene podloge, pa izaberi lokalni teren.",
      },
      {
        title: "Igraj, beleži rezultat i napreduj",
        copy:
          "Potvrdi meč, zabeleži rezultat i prati napredak iz meča u meč.",
      },
    ],
  },
  gallery: {
    kicker: "U aplikaciji Tennect",
    title: "Sve za tvoj tenis u jednoj aplikaciji.",
    swipe: "Prevuci i pogledaj funkcije aplikacije →",
    items: {
      availability: {
        label: "Podesi dostupnost",
        alt: "Profil igrača u aplikaciji Tennect sa kalendarom dostupnosti i podešavanjem zahteva",
        action: "Istraži dostupnost",
        copy:
          "Pokaži drugim igračima kada možeš da igraš i odredi kada mogu da ti pošalju zahtev.",
        details: [
          "Izaberi dane i termine kada si obično dostupan za tenis.",
          "Odredi da li drugi igrači mogu da ti šalju zahteve izvan tvojih izabranih termina.",
          "Promeni dostupnost kad god se promeni tvoja nedeljna rutina.",
        ],
        walkthrough: {
          title: "Izaberi datum i period",
          alt: "Tennect podešavanje dnevne dostupnosti sa periodima, nedeljnim ponavljanjem i vremenskom prognozom",
          details: [
            "Dodirni željeni datum u kalendaru dostupnosti da otvoriš podešavanje za taj dan.",
            "Dodirni period Jutro, Popodne ili Veče da obeležiš kada si dostupan za igru.",
            "Uključi Ponavljaj nedeljno za svaki izabrani period koji želiš da se automatski ponavlja.",
            "Pogledaj vremensku prognozu za izabrani datum i period pre nego što isplaniraš igru.",
          ],
          privacy: {
            title: "Odredi ko vidi tvoju dostupnost",
            alt: "Tennect podešavanje privatnosti sa opcijama Svi, Konekcije i Privatno",
            details: [
              "Otvori Podešavanja privatnosti da odrediš ko može da vidi tvoju dostupnost za tenis.",
              "Izaberi Svi kada želiš da tvoju dostupnost vide svi igrači.",
              "Izaberi Konekcije da je vide samo igrači sa kojima si povezan.",
              "Izaberi Privatno kada ne želiš da tvoju dostupnost vidi bilo ko drugi.",
            ],
            options: ["Svi", "Konekcije", "Privatno"],
          },
        },
      },
      matches: {
        label: "Organizuj mečeve",
        alt: "Pregled meča u aplikaciji Tennect sa igračima, vremenom, podlogom i statusom Na čekanju",
        action: "Istraži organizaciju mečeva",
        copy:
          "Proveri ko ti je protivnik, gde igrate i da li je meč potvrđen.",
        details: [
          "Odmah vidi protivnika, datum, vreme, teren i status meča.",
          "Odgovori na nove zahteve i prati predstojeće potvrđene mečeve.",
          "Vrati se završenim mečevima kada želiš da pregledaš svoju istoriju.",
        ],
      },
      courts: {
        label: "Pronađi terene",
        alt: "Rezultati pretrage teniskih terena u Tennect aplikaciji",
        action: "Istraži pretragu terena",
        copy:
          "Sačuvaj omiljene terene da ih lako pronađeš kad dogovaraš sledeći meč.",
        details: [
          "Pretraži terene u blizini i uporedi korisne informacije u jasnoj listi.",
          "Proveri ocene, radno vreme, kontakt podatke i lokaciju.",
          "Sačuvaj favorite kako bi proverene terene ponovo pronašao bez muke.",
        ],
      },
      coaches: {
        ...coachDiscovery,
        label: "Pronađi trenera",
        copy: "Pogledaj iskustvo i sertifikate trenera i proveri da li radi sa igračima tvog nivoa.",
      },
      ranking: {
        label: "Napreduj na rang-listi",
        alt: "Globalna rang-lista tenisera u Tennect aplikaciji",
        action: "Istraži rang-liste",
        copy:
          "Pogledaj svoju poziciju i prati napredak na gradskoj, državnoj i globalnoj rang-listi.",
        details: [
          "Prebacuj se između gradske, državne i globalne rang-liste.",
          "Prati trenutnu poziciju, nivo i napredak na rang-listi.",
          "Potvrđeni rezultati mečeva grade jasniju sliku tvog napretka.",
        ],
      },
      news: {
        label: "Prati teniske vesti",
        alt: "Teniske vesti i objave zajednice u Tennect aplikaciji",
        action: "Istraži teniske vesti",
        copy:
          "Ostani povezan sa tenisom kroz relevantne vesti i aktivnosti Tennect zajednice.",
        details: [
          "Čitaj teniske priče bez napuštanja aplikacije koju koristiš za igru.",
          "Prati novosti o igračima, mečevima i široj teniskoj zajednici.",
          "Lako pređi sa čitanja na povezivanje i organizaciju sledećeg meča.",
        ],
      },
    },
  },
  seo: {
    kicker: "Napravljeno za igrače, ne za gledaoce",
    title: "Pametniji način da igraš više tenisa.",
    copy:
      "Tennect je aplikacija za tenis koja povezuje igrače, terene, mečeve i tvoj napredak—od pronalaženja partnera do sledećeg takmičarskog meča.",
    keywords: [
      "Pronađi teniske partnere",
      "Otkrij teniske terene",
      "Zakaži mečeve",
      "Beleži rezultate",
      "Uporedi rang-liste",
      "Prati teniske vesti",
    ],
  },
  faq: {
    kicker: "Česta pitanja",
    title: "Za igrače i trenere.",
    ask: "Pitaj nas bilo šta",
    items: [
      {
        question: "Kako da pronađem partnera za tenis u blizini?",
        answer:
          "Tennect omogućava pretragu igrača po lokaciji, nivou igre, omiljenoj podlozi i dostupnosti, pa lakše možeš pronaći odgovarajućeg teniskog partnera u blizini.",
      },
      {
        question: "Kako da pronađem trenera i zatražim trening?",
        answer:
          "U pretrazi izaberi „Treneri“. Na profilu pogledaj vrste treninga, cene, lokacije i slobodne termine. Izaberi termin i pošalji zahtev. Trening je potvrđen kada trener prihvati zahtev.",
      },
      {
        question: "Mogu li u aplikaciji Tennect da pronađem teniske terene?",
        answer:
          "Da. Pretraži terene u listi ili na mapi, pogledaj ocene i radno vreme, sačuvaj favorite i otvori kontakt ili lokaciju terena.",
      },
      {
        question: "Mogu li da organizujem meč i vodim rezultat?",
        answer:
          "Da. Tennect podržava zahteve za meč i trening, zakazivanje, potvrdu meča, vođenje rezultata uživo, potvrdu rezultata, istoriju i statistiku.",
      },
      {
        question: "Kako da napravim profil trenera?",
        answer:
          "Izaberi ulogu trenera pri registraciji ili dodaj trenerski profil iz podešavanja postojećeg naloga. Na profilu možeš da navedeš iskustvo, sertifikate, vrste treninga, terene i cene. Isti nalog može da ima i profil igrača.",
      },
      {
        question: "Kako kao trener podešavam termine i odgovaram na zahteve?",
        answer:
          "U Rasporedu odredi radne dane, periode, terene i trajanje termina. Kada igrač zatraži termin, zahtev vidiš u obaveštenjima i rasporedu, gde možeš da ga potvrdiš ili odbiješ.",
      },
      {
        question: "Mogu li da zakažem trening za nekoga ko nema Tennect?",
        answer:
          "Da. Upiši ime osobe i ručno zabeleži trening u rasporedu. Ta osoba ne mora da otvori nalog. Igraču koji već koristi Tennect možeš da pošalješ poziv kroz aplikaciju.",
      },
      {
        question: "Da li je Tennect samo za napredne igrače?",
        answer:
          "Ne. Ako tek učiš tenis, možeš da pronađeš trenera za prve treninge. Ako već igraš, filteri ti pomažu da pronađeš partnera koji odgovara tvom nivou.",
      },
      {
        question: "Koje jezike Tennect podržava?",
        answer:
          "Ovaj sajt je trenutno dostupan na engleskom, srpskom i ruskom, dok Tennect aplikacija uključuje interfejs na 23 jezika.",
      },
      {
        question: "Da li je Tennect besplatan?",
        answer:
          "Tennect je besplatan za preuzimanje. Možeš da napraviš profil, tražiš igrače i pronađeš terene. U aplikaciji možeš da vidiš šta uključuju Tennect Pro za igrače i Coach Pro za trenere, kao i cenu i trajanje pretplate pre kupovine.",
      },
      {
        question: "Da li Tennect rezerviše teren?",
        answer:
          "Ne direktno. Tennect ti pomaže da pronađeš teren i proveriš lokaciju, ocene, radno vreme i kontakt podatke. Rezervaciju trenutno obavljaš direktno sa klubom ili upravljačem terena.",
      },
      {
        question: "Kako se određuje nivo igrača?",
        answer:
          "Početni nivo određuje se kratkom samoprocenom tokom registracije. Nakon toga se automatski menja kroz evidentirane mečeve i treninge. Što više igraš i beležiš aktivnosti, sistem brže može da prepozna i prikaže tvoj napredak.",
      },
      {
        question: "Na kojim uređajima je aplikacija dostupna?",
        answer:
          "Tennect je dostupan za iPhone i zahteva iOS 18.6 ili noviji. Dostupan je i za Android uređaje putem Google Play prodavnice.",
      },
    ],
  },
  finalCta: {
    kicker: "Jedna teniska zajednica",
    title: "Vidimo se na terenu.",
    copy:
      "Preuzmi Tennect da pronađeš partnera, dogovoriš trening ili vodiš svoj trenerski raspored.",
    button: "Preuzmi Tennect",
  },
  footer: {
    tagline: "Pronađi pravog partnera za igru.",
    contact: "Kontakt",
    privacy: "Privatnost",
    terms: "Uslovi",
  },
  metadata: {
    title: "Aplikacija za tenis: igrači, treneri i tereni | Tennect",
    description:
      "Pronađi igrače, trenere i terene u blizini. Dogovori meč ili zatraži čas tenisa. Kao trener, vodi raspored i primaj zahteve za trening na Tennectu.",
    ogTitle: "Tennect — Za teniske igrače i trenere",
    ogDescription:
      "Pronađi partnera ili teren, dogovori trening ili predstavi svoj rad igračima.",
    ogAlt: "Tennect — Tvoj sledeći teniski meč počinje ovde",
  },
  schema: {
    description:
      "Aplikacija za tenis za pronalaženje igrača, trenera i terena, organizovanje mečeva i upravljanje zahtevima za trening.",
    features: {
      playerDiscovery: "Pronađi tenisere u blizini",
      courtDiscovery: "Otkrij obližnje teniske terene",
      matchOrganization: "Zakaži teniske mečeve i treninge",
      liveScoring: "Prati rezultat uživo i istoriju mečeva",
      rankings: "Uporedi statistiku i rang-liste",
      news: "Prati teniske vesti i objave zajednice",
      coaches: "Pronađi trenere, pošalji zahtev za trening i upravljaj trenerskim terminima",
    },
  },
};
