import type { AudienceContent } from "./audience-content";

export const srAudience = {
  skip: "Preskoči na sadržaj",
  playerSearchAlt: "Ekran za pretragu igrača u aplikaciji Tennect",
  home: {
    title: "Igraj. Treniraj. Poveži se.",
    lead: "Tennect je aplikacija za tenis koja ti pomaže da pronađeš partnera za igru, zakažeš trening ili organizuješ svoj rad kao trener.",
    community: "Zajednica",
    about: {
      label: "O nama",
      title: "Teniska zajednica na jednom mestu.",
      mission: "Naša misija",
      copy: "Želimo da svako ko voli tenis ima s kim da izađe na teren. Zato na jednom mestu okupljamo rekreativce, trenere i sve koji tek uče da igraju.",
    },
  },
  pages: {
    players: {
      label: "Igrači",
      choice: "Želim da igram",
      invitation: "Pronađi partnera i organizuj meč.",
      title: "Više vremena na terenu.",
      lead: "Pronađi sparing partnera svog nivoa, izaberi teren u blizini i dogovori meč kad vam oboma odgovara.",
      explore: "Pogledaj funkcije za igrače",
      previewAlt: "Rezultat meča sa osvojenim setovima u Tennect novostima",
      cta: { kicker: "Za igrače", title: "Spreman za sledeći meč?", copy: "Podeli kada si slobodan i pozovi partnera na meč.", button: "Preuzmi Tennect" },
      metadata: {
        title: "Pronađi partnera za tenis u blizini | Tennect",
        description: "Na Tennectu pronađi sparing partnera svog nivoa, uporedi slobodne termine i izaberi teren. Dogovori meč i sačuvaj rezultat.",
      },
    },
    training: {
      label: "Treninzi",
      choice: "Tražim trenera",
      invitation: "Pronađi trenera i zakaži trening.",
      title: "Pronađi trenera. Unapredi svoju igru.",
      lead: "Pronađi teniskog trenera koji odgovara tvom nivou, ciljevima i rasporedu.",
      explore: "Kako do treninga",
      previewAlt: "Opcija za zakazivanje treninga u odeljku Moji treneri na profilu igrača",
      cta: { kicker: "Treninzi", title: "Vreme je za trening.", copy: "Izaberi trenera i pošalji zahtev za termin koji ti odgovara.", button: "Preuzmi Tennect" },
      metadata: {
        title: "Treninzi tenisa: pronađi trenera i zakaži termin | Tennect",
        description: "Pronađi teniskog trenera u blizini. Uporedi cene individualnih i grupnih treninga, pogledaj lokacije i slobodne termine i pošalji zahtev preko Tennecta.",
      },
    },
    coaches: {
      label: "Za trenere",
      choice: "Ja sam trener",
      invitation: "Predstavi svoj rad i organizuj termine.",
      title: "Poveži se sa igračima. Omogući im lako zakazivanje treninga.",
      lead: "Omogući igračima da te pronađu, vide kada si slobodan i pošalju zahtev za trening. Vodi raspored u istoj aplikaciji.",
      explore: "Pogledaj funkcije za trenere",
      previewAlt: "Profil trenera u aplikaciji Tennect sa cenama treninga, lokacijama i sertifikatima",
      cta: { kicker: "Za trenere", title: "Olakšaj igračima da te pronađu.", copy: "Preuzmi Tennect i napravi trenerski profil u aplikaciji.", button: "Preuzmi Tennect" },
      metadata: {
        title: "Aplikacija za teniske trenere: termini i zahtevi | Tennect",
        description: "Pojednostavi zakazivanje treninga na Tennectu. Objavi cene i slobodne termine, odgovaraj na zahteve igrača i vodi raspored individualnih i grupnih treninga.",
      },
    },
  },
} satisfies AudienceContent;
