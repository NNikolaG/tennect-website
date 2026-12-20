import type { AudienceContent } from "./audience-content";

export const srAudience = {
  home: {
    title: "Igraj. Treniraj. Poveži se.",
    lead: "Pronađi partnera za igru, zakaži trening ili predstavi svoj rad kao trener. Sve na jednom mestu.",
    community: "Zajednica",
    about: {
      label: "O nama",
      title: "Teniska zajednica na jednom mestu.",
      mission: "Naša misija",
      copy: "Okupljamo rekreativne tenisere i sve koji žele da nauče da igraju. Bilo da prvi put uzimaš reket u ruke ili već redovno izlaziš na teren, na Tennectu možeš da pronađeš partnera za igru ili trenera uz kog ćeš napredovati.",
    },
  },
  pages: {
    players: {
      label: "Igrači",
      invitation: "Pronađi igrače, trenere i terene.",
      title: "Više vremena na terenu.",
      lead: "Pronađi partnera svog nivoa, otkrij terene u blizini i dogovori trening sa trenerom koji ti odgovara.",
      explore: "Pogledaj funkcije za igrače",
      previewAlt: "Ekran za pretragu igrača u aplikaciji Tennect",
      cta: { kicker: "Za igrače", title: "Spreman za sledeći meč?", copy: "Pronađi igrače i trenere, podeli kada možeš da igraš i izađi na teren.", button: "Preuzmi Tennect" },
      metadata: {
        title: "Pronađi partnera za tenis u blizini | Tennect",
        description: "Na Tennectu pronađi sparing partnera svog nivoa, uporedi slobodne termine i izaberi teren. Dogovori meč i sačuvaj rezultat.",
      },
    },
    coaches: {
      label: "Treneri",
      invitation: "Predstavi svoj rad, podesi raspored i primaj zahteve za trening.",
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
