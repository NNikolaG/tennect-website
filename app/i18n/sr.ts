import type { SiteContent } from "./types";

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
    nextSlide: "Sledeći slajd",
    previousSlide: "Prethodni slajd",
    slide: "Slajd",
    slideOf: "od",
  },
  nav: {
    features: "Funkcije",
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
    players: {
      kicker: "Igrači",
      title: "Od prvog dogovora do rezultata.",
      copy: "Sa kim igraš, gde i kada? Otvori karticu da vidiš kako da dogovoriš meč, podesiš ko vidi tvoje slobodne termine ili proveriš plasman.",
    },
    training: {
      kicker: "Teniski treninzi",
      title: "Kako da izabereš trenera?",
      copy: "Za prve udarce potraži trenera koji radi sa početnicima. Ako već igraš, razmisli šta želiš da popraviš, pa uporedi trenere i njihove termine.",
    },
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
      title: "Pronađi partnera za tenis",
      copy: "Potraži igrače svog nivoa u blizini. Uporedi kada možete da igrate i izaberi ko vidi tvoju dostupnost.",
      alt: "Pretraga igrača na Tennectu sa gradom i nivoom igre uz svaki profil",
      details: [
        "U Pretrazi izaberi Igrači i postavi lokaciju i nivo igre.",
        "Ako želiš da igraš na šljaci ili određenog dana, dodaj podlogu ili datum.",
        "Otvori profil i proveri da li vam se slobodni termini poklapaju, ako ih igrač deli.",
      ],
    },
    courts: {
      eyebrow: "Tereni",
      title: "Izaberi gde igrate",
      copy: "Na mapi pronađi teniske terene koji vam oboma odgovaraju. Pogledaj ocene, radno vreme i kontakt kluba.",
      alt: "Lista teniskih terena u blizini sa udaljenošću, ocenama i prečicom do mape",
      details: [
        "U Pretrazi izaberi Tereni i otvori mapu.",
        "Pogledaj adresu terena i proveri radno vreme ako je navedeno.",
        "Rezerviši teren direktno kod kluba. Omiljene terene možeš da sačuvaš na Tennectu.",
      ],
    },
    match: {
      eyebrow: "Dan meča",
      title: "Dogovori meč i upiši rezultat",
      copy: "Predloži vreme i teren. Kad protivnik prihvati poziv, vodi rezultat tokom meča i sačuvaj konačan ishod.",
      alt: "Pregled meča sa imenima igrača, vremenom početka, podlogom i zahtevom na čekanju",
      details: [
        "Sa profila igrača pošalji zahtev za meč sa predlogom termina i terena.",
        "U pregledu meča proveri status. Zahtev na čekanju još nije potvrđen.",
        "Posle poslednjeg poena potvrdi rezultat i pogledaj meč u istoriji.",
      ],
    },
    progress: {
      eyebrow: "Rang-lista i vesti",
      title: "Prati svoj napredak",
      copy: "Uporedi svoj plasman sa igračima sličnog nivoa. U vestima prati mečeve i objave teniske zajednice.",
      alt: "Tennect rang-lista sa trenutnom pozicijom igrača i filterom za nivo igre",
      details: [
        "Otvori rang-listu i pogledaj svoje mesto i ukupan broj igrača.",
        "Izaberi gradski, državni ili svetski plasman.",
        "Uključi Moj nivo za poređenje sa igračima svog nivoa.",
      ],
    },
    coaches: {
      eyebrow: "Pretraga trenera",
      title: "Pronađi trenera u blizini",
      copy: "Suzi izbor prema gradu, nivou igre, jeziku i budžetu. Već u rezultatima možeš da uporediš cene treninga.",
      alt: "Kartica Treneri u Tennect pretrazi sa lokacijama i cenama treninga",
      details: [
        "Sa profila igrača otvori Pretragu i izaberi Treneri.",
        "Podesi lokaciju i svoj nivo igre. Po potrebi dodaj jezik ili raspon cena.",
        "Otvori profile trenera koji odgovaraju tvojoj pretrazi.",
      ],
    },
    profile: {
      eyebrow: "Profil trenera",
      title: "Proveri s kim i gde treniraš",
      copy: "Pogledaj iskustvo, sertifikate i lokacije treninga. Proveri sa kojim nivoima igrača trener radi.",
      alt: "Profil trenera na Tennectu sa iskustvom, jezicima, lokacijama i sertifikatima",
      details: [
        "Proveri da li trener radi sa početnicima ili iskusnijim igračima.",
        "Pogledaj navedene kvalifikacije i jezike na kojima drži treninge.",
        "Pronađi teren na mapi i proveri da li trener dolazi na drugu lokaciju.",
      ],
    },
    formats: {
      eyebrow: "Vrste treninga",
      title: "Samostalno ili u grupi?",
      copy: "Za rad na servisu razmisli o individualnom času. Za igru sa drugima proveri da li trener nudi grupni trening ili sparing.",
      alt: "Vrste treninga koje trener nudi: individualni trening, grupni trening i sparing",
      details: [
        "Na profilu pogledaj koje vrste treninga trener nudi.",
        "Uporedi cene i proveri da li je korišćenje terena uračunato.",
        "Ako biraš grupni trening, dodaj učesnike u zahtev.",
      ],
    },
    request: {
      eyebrow: "Zahtev i potvrda",
      title: "Zatraži termin treninga",
      copy: "Izaberi slobodan termin i napiši šta želiš da vežbaš. Trening je zakazan tek kada trener prihvati zahtev.",
      alt: "Dostupni dani, slobodni termini i tereni na profilu trenera",
      details: [
        "Na profilu trenera otvori Termine i izaberi dan i vreme.",
        "Izaberi vrstu treninga i teren, proveri cenu i dodirni „Pošalji zahtev“.",
        "U Terminima prati odgovor trenera. Slanje zahteva ne rezerviše teren.",
      ],
    },
  },
  featureSlides: {
    availability: {
      title: "Podesi dostupnost",
      alt: "Profil igrača sa nedeljnim kalendarom dostupnosti za igru",
      details: [
        "Na svom profilu otvori kalendar dostupnosti za igru.",
        "Izaberi dan kada ti odgovara meč.",
        "Odredi da li primaš zahteve i izvan označenih termina.",
      ],
    },
    edit: {
      title: "Izaberi deo dana",
      alt: "Podešavanje jutarnjih, popodnevnih i večernjih termina sa nedeljnim ponavljanjem",
      details: [
        "Označi jutro, popodne ili veče za izabrani datum.",
        "Uključi nedeljno ponavljanje za redovne termine.",
        "Za igru na otvorenom proveri prognozu za taj period.",
      ],
    },
    privacy: {
      title: "Ko vidi tvoju dostupnost?",
      alt: "Podešavanja privatnosti na Tennectu sa tri opcije za prikaz dostupnosti",
      options: ["Svi", "Konekcije", "Privatno"],
      details: [
        "Svi: slobodne termine vide svi igrači.",
        "Konekcije: termine vide samo igrači sa kojima si povezan.",
        "Privatno: samo ti vidiš svoje termine.",
      ],
    },
    news: {
      title: "Prati teniske vesti",
      alt: "Najava meča u teniskim vestima sa igračima, vremenom i podlogom",
      details: [
        "U Vestima izaberi Mečevi za najave i rezultate.",
        "Pogledaj ko igra, gde se meč održava i na kojoj podlozi.",
        "Otvori Objave za fotografije i savete iz zajednice.",
      ],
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
        page: "players",
        question: "Kako da pronađem partnera za tenis u blizini?",
        answer:
          "Tennect omogućava pretragu igrača po lokaciji, nivou igre, omiljenoj podlozi i dostupnosti, pa lakše možeš pronaći odgovarajućeg teniskog partnera u blizini.",
      },
      {
        page: "training",
        question: "Kako da pronađem trenera i zatražim trening?",
        answer:
          "U pretrazi izaberi „Treneri“. Na profilu pogledaj vrste treninga, cene, lokacije i slobodne termine. Izaberi termin i pošalji zahtev. Trening je potvrđen kada trener prihvati zahtev.",
      },
      {
        page: "players",
        question: "Mogu li u aplikaciji Tennect da pronađem teniske terene?",
        answer:
          "Da. Pretraži terene u listi ili na mapi, pogledaj ocene i radno vreme, sačuvaj favorite i otvori kontakt ili lokaciju terena.",
      },
      {
        page: "players",
        question: "Mogu li da organizujem meč i vodim rezultat?",
        answer:
          "Da. Tennect podržava zahteve za meč i trening, zakazivanje, potvrdu meča, vođenje rezultata uživo, potvrdu rezultata, istoriju i statistiku.",
      },
      {
        page: "coaches",
        question: "Kako da napravim profil trenera?",
        answer:
          "Izaberi ulogu trenera pri registraciji ili dodaj trenerski profil iz podešavanja postojećeg naloga. Na profilu možeš da navedeš iskustvo, sertifikate, vrste treninga, terene i cene. Isti nalog može da ima i profil igrača.",
      },
      {
        page: "coaches",
        question: "Kako kao trener podešavam termine i odgovaram na zahteve?",
        answer:
          "U Rasporedu odredi radne dane, periode, terene i trajanje termina. Kada igrač zatraži termin, zahtev vidiš u obaveštenjima i rasporedu, gde možeš da ga potvrdiš ili odbiješ.",
      },
      {
        page: "coaches",
        question: "Mogu li da zakažem trening za nekoga ko nema Tennect?",
        answer:
          "Da. Upiši ime osobe i ručno zabeleži trening u rasporedu. Ta osoba ne mora da otvori nalog. Igraču koji već koristi Tennect možeš da pošalješ poziv kroz aplikaciju.",
      },
      {
        page: "home",
        question: "Da li je Tennect samo za napredne igrače?",
        answer:
          "Ne. Ako tek učiš tenis, možeš da pronađeš trenera za prve treninge. Ako već igraš, filteri ti pomažu da pronađeš partnera koji odgovara tvom nivou.",
      },
      {
        page: "home",
        question: "Koje jezike Tennect podržava?",
        answer:
          "Ovaj sajt je trenutno dostupan na engleskom, srpskom i ruskom, dok Tennect aplikacija uključuje interfejs na 23 jezika.",
      },
      {
        page: "home",
        question: "Da li je Tennect besplatan?",
        answer:
          "Tennect je besplatan za preuzimanje. Možeš da napraviš profil, tražiš igrače i pronađeš terene. U aplikaciji možeš da vidiš šta uključuju Tennect Pro za igrače i Coach Pro za trenere, kao i cenu i trajanje pretplate pre kupovine.",
      },
      {
        page: "home",
        question: "Da li Tennect rezerviše teren?",
        answer:
          "Ne direktno. Tennect ti pomaže da pronađeš teren i proveriš lokaciju, ocene, radno vreme i kontakt podatke. Rezervaciju trenutno obavljaš direktno sa klubom ili upravljačem terena.",
      },
      {
        page: "players",
        question: "Kako se određuje nivo igrača?",
        answer:
          "Početni nivo određuje se kratkom samoprocenom tokom registracije. Nakon toga se automatski menja kroz evidentirane mečeve i treninge. Što više igraš i beležiš aktivnosti, sistem brže može da prepozna i prikaže tvoj napredak.",
      },
      {
        page: "home",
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
