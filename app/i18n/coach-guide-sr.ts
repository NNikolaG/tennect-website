import type { CoachGuideCopy } from "./coach-guide";

export const srCoachGuide = {
  title: "Tvoj trenerski dan na Tennectu.",
  intro: "Pogledaj šta igrači vide na tvom profilu i kako ti, sa svoje strane, vodiš termine, zahteve i treninge.",
  navLabel: "Vodič za trenere",
  evidence: {
    titles: {
      profile: "Uređivanje profila",
      availability: "Radni dani i slobodni termini",
      bookings: "Zahtevi, pozivi i ručni unos",
      statistics: "Popunjenost i potražnja",
      media: "Fotografije, video i objave",
    },
    note: "Prevuci kroz snimke ili otvori ekran u punoj veličini.",
    open: "Otvori originalni ekran",
    captions: {
      pricing: "Uredi iskustvo, jezike i cene",
      levels: "Izaberi nivoe igrača",
      formats: "Izaberi formate treninga",
      locations: "Dodaj terene i radijus dolaska",
      certificates: "Pronađi i dodaj sertifikate",
      schedule: "U Rasporedu otvori Edit pored Radni dani",
      workdays: "Raspored · Edit: izaberi i uključi radne dane",
      periods: "Dodaj periode, terene i trajanje termina",
      requests: "Zahtev igrača: potvrdi ili odbij",
      invite: "Izaberi igrača sa nalogom i pripremi poziv",
      manual: "Upiši ime osobe bez naloga i rezerviši termin",
      stats: "Coach Pro · mesečni pregled i popunjenost",
      demand: "Coach Pro · evidentirani iznosi i potražnja",
      "media-photos": "Mediji · Fotografije sa treninga",
      "media-videos": "Mediji · Video klipovi",
      news: "Vesti → Objave · Utisci sa treninga",
    },
  },
  profile: {
    nav: "Profil",
    title: "Pokaži šta nudiš i gde treniraš.",
    copy: "Igrači u pretrazi otvaraju tvoj profil, upoređuju cene i proveravaju da li im odgovaraju tvoji termini i lokacije.",
    fields: [
      { title: "Iskustvo, nivoi i jezici", copy: "Unesi od koje godine radiš kao trener, na kojim jezicima držiš treninge i sa kojim nivoima igrača radiš, od početnika do naprednih." },
      { title: "Formati i cene", copy: "Označi individualne i grupne treninge ili sparing. Unesi satnice za individualni i grupni trening, odaberi valutu i navedi da li je teren uračunat." },
      { title: "Sertifikati", copy: "Pronađi svoje kvalifikacije u katalogu po nazivu ili zemlji. Na profilu se prikazuju naziv sertifikata, izdavalac i godina ako je dostupna." },
      { title: "Tereni i lokacije", copy: "Dodaj terene na kojima radiš. Ako dolaziš i na druge terene, navedi koliko kilometara si spreman da putuješ." },
    ],
  },
  availability: {
    nav: "Dostupnost",
    title: "Otvori termine koji ti odgovaraju.",
    copy: "U kartici Raspored, pored Radni dani, dodirni Edit (Uredi). Izaberi dan u vrhu ekrana, uključi Radni dan, dodaj periode i sačuvaj izmene.",
    steps: [
      { title: "Izaberi radne dane", copy: "Označi dane kada radiš. Za dane kada ne radiš neće se nuditi termini." },
      { title: "Dodaj periode i terene", copy: "Upiši početak i kraj jednog ili više perioda u danu i poveži ih sa terenima na kojima tada radiš." },
      { title: "Podesi trajanje termina", copy: "Odaberi 30, 60 ili 90 minuta. Raspored će od izabranih perioda formirati termine koje igrači mogu da zatraže." },
    ],
  },
  bookings: {
    nav: "Zakazivanje",
    title: "Tri načina da zakažeš trening.",
    copy: "Zahtevi igrača, tvoji pozivi i dogovori napravljeni van aplikacije nalaze se u istom rasporedu.",
    scenarios: [
      { title: "Igrač ti šalje zahtev", copy: "Igrač sa profila bira slobodan termin. Zahtev vidiš u obaveštenjima i u rasporedu kao termin na čekanju. Proveri format, vreme i teren, pa ga potvrdi ili odbij." },
      { title: "Ti pozivaš igrača koji ima Tennect", copy: "Otvori slobodan termin, odaberi format, pronađi igrača u aplikaciji i pošalji poziv. Igrač može da odgovori iz aplikacije." },
      { title: "Ručno zakazuješ za osobu bez aplikacije", copy: "Ako ste se dogovorili telefonom ili uživo, upiši ime osobe, odaberi teren i po potrebi unesi cenu treninga i terena. Termin se beleži u tvom rasporedu bez naloga za tu osobu." },
    ],
  },
  statistics: {
    nav: "Statistika",
    title: "Vidi kako ti se puni raspored.",
    copy: "U Rasporedu otvori karticu Statistika. Pregledaj nedelju, mesec, godinu ili ceo period da vidiš koliko vremena odlazi na treninge i kada se termini najviše popunjavaju.",
    access: "Detaljna statistika dostupna je uz Coach Pro.",
    details: [
      { title: "Termini i prisustvo", copy: "Prati popunjenost, sate održanih treninga, jedinstvene igrače i odnos individualnih i grupnih treninga." },
      { title: "Istorija po igraču", copy: "Otvori pregled pojedinačnih treninga i vidi ko je dolazio, koliko puta i da li je termin zakazan kroz aplikaciju ili ručno." },
      { title: "Potražnja i evidentirani iznosi", copy: "Pronađi slabije popunjene sate ili dane i pregledaj evidentirane iznose održanih treninga po valuti. To je evidencija, ne naplata kroz aplikaciju." },
    ],
  },
  media: {
    nav: "Mediji i objave",
    title: "Pokaži kako izgleda trening.",
    copy: "U kartici Mediji na trenerskom profilu igrači mogu da pogledaju tvoje fotografije i video klipove. U Vestima, pod Objavama, možeš da podeliš kratak osvrt sa treninga uz fotografiju ili video.",
    galleryTitle: "Sa terena",
    photo: { title: "Forhend na šljaci", copy: "Trenerka posmatra završetak udarca tokom rada na forhendu." },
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
