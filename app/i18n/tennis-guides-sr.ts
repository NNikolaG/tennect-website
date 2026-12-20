import type { TennisGuidesContent } from "./tennis-guides";

export const srTennisGuides = {
  common: {
    title: "Kratki vodiči za više tenisa.", players: "Za igrače i početnike", coaches: "Za trenere",
    read: "Pročitaj vodič", explore: "Pogledaj korake", breadcrumb: "Putanja stranice",
    steps: "Korak po korak.", faq: "Dobro je da znaš.", related: "Pročitaj i ove vodiče.",
    downloadKicker: "Sledeći korak je na terenu", screenNav: "Ekrani aplikacije",
  },
  guides: {
    findPartner: {
      title: "Kako pronaći partnera za tenis svog nivoa",
      label: "Partner za tenis",
      summary: "Pronađi partnera za tenis na Tennectu: proceni svoj nivo, filtriraj igrače prema lokaciji i dostupnosti i pošalji zahtev za meč.",
      lead: "Dobar meč počinje dogovorom sa igračem koji ti odgovara. Uporedi nivo igre, lokaciju i slobodno vreme, pa predloži susret bez beskrajnih grupnih poruka.",
      steps: [
        { title: "Počni od svog nivoa", copy: "Popuni profil igrača i završi procenu nivoa. Tako drugi igrači imaju jasniju sliku o tvojoj igri, a ti možeš da tražiš partnere sličnog iskustva." },
        { title: "Suzi pretragu igrača", copy: "U Pretrazi izaberi Igrači i otvori filtere. Odaberi nivo i lokaciju, a zatim po potrebi podlogu, datume i dostupnost koji ti odgovaraju." },
        { title: "Uporedi profile i dostupnost", copy: "Otvori profil igrača i pogledaj prikazani nivo i podatke o igri. Proveri da li vam odgovaraju isti termini i lokacija; vidljivi podaci zavise od podešavanja privatnosti igrača." },
        { title: "Predloži meč", copy: "Sa profila pošalji zahtev za meč i proveri predloženo vreme i teren. Prati odgovor i dogovorite detalje pre dolaska. Prikaz meča ti pomaže da na jednom mestu vidiš učesnike, termin i status." },
      ],
      note: "Sličan nivo je dobar početak, ne garancija izjednačenog meča. Procena nivoa i dogovor sa partnerom su važniji od same oznake na profilu.",
      hero: { caption: "Pretraga → Igrači", alt: "Originalni Tennect iOS ekran pretrage igrača sa nivoima igre i lokacijama" },
      evidence: {
        title: "Dogovor koji možeš da proveriš.",
        copy: "Na prikazu meča vidiš protivnika, vreme, teren i status. Ako piše da je zahtev na čekanju, meč još nije potvrđen.",
        screens: [{ caption: "Pregled meča · učesnici, termin i status", alt: "Originalni Tennect iOS pregled meča sa dva igrača i zahtevom na čekanju" }],
      },
      faq: [
        { question: "Zašto ne mogu da pošaljem zahtev za meč?", answer: "Oba igrača treba da imaju završenu procenu nivoa. Slanje zahteva zavisi i od pristupa toj funkciji na tvom nalogu; prati objašnjenje koje aplikacija prikazuje." },
        { question: "Šta ako nema igrača koji ispunjavaju sve filtere?", answer: "Proširi lokaciju ili promeni datume, dostupnost i podlogu. Pretraga prikazuje profile prema odabranim uslovima; ne dodeljuje automatski protivnika." },
      ],
      featureLink: "Pogledaj pretragu igrača",
      cta: { title: "Pronađi partnera. Izađi na teren.", copy: "Preuzmi Tennect, popuni profil i potraži igrače za sledeći meč." },
    },
    findCoach: {
      title: "Kako izabrati teniskog trenera",
      label: "Izbor trenera",
      summary: "Izaberi teniskog trenera prema nivou igre, iskustvu, lokaciji i budžetu. Uporedi profile, formate treninga i uslove na Tennectu.",
      lead: "Najvažnije je da trener odgovara tvom cilju: prvi udarci, sigurniji servis ili napredak u igri. Na Tennectu uporedi ono što treneri nude pre nego što zatražiš termin.",
      steps: [
        { title: "Odredi šta želiš da vežbaš", copy: "Razmisli o svom nivou, cilju i vremenu koje možeš da izdvojiš. U Pretrazi izaberi Treneri i suzi izbor prema lokaciji, budžetu, nivou igrača i jeziku." },
        { title: "Pogledaj iskustvo i kvalifikacije", copy: "Na profilu uporedi iskustvo, navedene sertifikate, jezike i nivoe sa kojima trener radi. Traži podatke relevantne za tvoje potrebe, naročito ako tek počinješ." },
        { title: "Uporedi format, cenu i teren", copy: "Proveri da li trener nudi individualne ili grupne treninge, koliko koštaju i gde se održavaju. Obrati pažnju na to da li je teren uračunat u cenu. Ako nešto nije navedeno, razjasni pre treninga." },
        { title: "Proveri da li vam se termini uklapaju", copy: "Pogledaj vreme koje je trener otvorio u kartici Termini. Izaberi trenera čija lokacija, format i raspored odgovaraju tvojoj rutini. Za sledeći korak otvori vodič za zakazivanje prvog treninga." },
      ],
      note: "Podaci na profilu predstavljaju ono što je trener naveo. Pri izboru sagledaj iskustvo, način rada i svoje ciljeve zajedno, a ne samo cenu ili naziv sertifikata.",
      hero: { caption: "Pretraga → Treneri", alt: "Originalni Tennect iOS ekran pretrage trenera sa lokacijama i cenama individualnih i grupnih treninga" },
      evidence: {
        title: "Izabrani treneri pri ruci.",
        copy: "Na svom profilu imaš odeljak Moji treneri. Kod trenera sa te liste, opcija Zakaži trening otvara njegove termine — ne potvrđuje trening automatski.",
        screens: [{ caption: "Profil igrača → Moji treneri", alt: "Originalni Tennect iOS profil igrača sa odeljkom Moji treneri" }],
      },
      faq: [
        { question: "Mogu li da pronađem trenera ako sam početnik?", answer: "Da. Izaberi svoj nivo u filterima i proveri sa kojim igračima trener radi. Pre treninga mu reci šta već znaš i šta želiš da naučiš." },
        { question: "Da li je dovoljno da gledam samo cenu?", answer: "Uporedi i format, lokaciju, jezike i iskustvo sa tvojim nivoom. Proveri da li je teren uključen kako bi razumeo ukupan dogovoreni trošak treninga." },
      ],
      featureLink: "Pogledaj pretragu trenera",
      cta: { title: "Pronađi trenera koji ti odgovara.", copy: "Preuzmi Tennect i uporedi trenere prema svojim ciljevima i rasporedu." },
    },
    firstLesson: {
      title: "Kako zakazati prvi trening preko Tennecta",
      label: "Prvi trening",
      summary: "Zakaži prvi trening preko Tennecta: otvori termine trenera, izaberi vreme i format, pošalji zahtev i sačekaj potvrdu.",
      lead: "Već si izabrao trenera? Sledeći korak je zahtev za konkretan termin. Evo šta treba da proveriš pre slanja i kako znaš da je trening dogovoren.",
      steps: [
        { title: "Otvori profil izabranog trenera", copy: "Prijavi se i koristi aktivan profil igrača, ne prikaz trenera. U Pretrazi otvori Treneri, pronađi izabrani profil i proveri cenu, format i lokaciju treninga." },
        { title: "Izaberi dan i slobodno vreme", copy: "Na profilu trenera otvori Termini. Izaberi dan i jedan od ponuđenih slobodnih termina. Ako nema odgovarajućeg vremena, proveri druge datume ili drugog trenera." },
        { title: "Proveri detalje zahteva", copy: "Izaberi ponuđeni format i teren, ako ih ima više. Za grupni trening dodaj učesnike. Proveri cenu i da li ona uključuje teren; u napomeni možeš da napišeš cilj svog prvog treninga." },
        { title: "Pošalji zahtev i prati odgovor", copy: "Dodirni Pošalji zahtev. Status prati u kartici Termini na profilu trenera. Trening je potvrđen tek kada trener prihvati zahtev — slanje zahteva samo po sebi nije potvrda." },
      ],
      note: "Zahtev za trening nije automatska rezervacija terena niti naplata. Sačekaj potvrdu trenera i razjasni cenu i lokaciju pre dolaska.",
      hero: { caption: "Pretraga → Treneri · otvori izabrani profil", alt: "Originalni Tennect iOS ekran pretrage iz kog igrač otvara profil trenera" },
      evidence: {
        title: "Prečica do narednog treninga.",
        copy: "Ako je trener na tvojoj listi Moji treneri, na profilu dodirni Zakaži trening. Otvaraju se njegovi termini, gde biraš vreme i šalješ novi zahtev.",
        screens: [{ caption: "Profil igrača → Moji treneri → Zakaži trening", alt: "Originalni Tennect iOS profil igrača sa prečicom Zakaži trening u odeljku Moji treneri" }],
      },
      faq: [
        { question: "Da li je trening zakazan čim pošaljem zahtev?", answer: "Ne. Zahtev prvo čeka odgovor trenera. Planiraj dolazak tek kada je potvrđen i kada su vam jasni vreme, lokacija i uslovi." },
        { question: "Šta ako cena ili teren nisu navedeni?", answer: "Dogovori ih sa trenerom pre treninga. Nemoj pretpostaviti da je korišćenje terena uključeno u cenu samo zato što je teren prikazan uz termin." },
      ],
      featureLink: "Pogledaj funkciju pronalaženja trenera",
      cta: { title: "Napravi prvi korak ka treningu.", copy: "Preuzmi Tennect, izaberi trenera i pošalji zahtev za termin koji ti odgovara." },
    },
    coachSchedule: {
      title: "Kako trener organizuje termine i zahteve za trening",
      label: "Raspored trenera",
      summary: "Organizuj radne dane, periode i zahteve za trening u Tennectu. Potvrdi termine, pozovi igrače ili ručno upiši osobe bez aplikacije.",
      lead: "Objavi vreme kada radiš i vodi zahteve i dogovorene treninge u istom rasporedu. Igrači vide ponuđene termine, a ti odlučuješ koje zahteve prihvataš.",
      steps: [
        { title: "Uključi radne dane", copy: "Na trenerskom profilu otvori Raspored i dodirni Edit (Uredi) pored Radni dani. Izaberi dan i uključi Radni dan. Dani kada ne radiš ne nude termine igračima." },
        { title: "Dodaj periode i trajanje", copy: "Za radni dan dodaj početak i kraj jednog ili više perioda i poveži terene. Odaberi trajanje termina: 30, 60 ili 90 minuta. Ovo podešavanje važi za radne dane, ne zasebno za svaki period. Sačuvaj izmene." },
        { title: "Odgovori na zahteve igrača", copy: "U rasporedu otvori termin na čekanju i proveri vreme, format i teren. Potvrdi ili odbij zahtev. Ne tretiraj zahtev na čekanju kao već potvrđen trening." },
        { title: "Upiši i treninge koje sam dogovoriš", copy: "Otvori slobodan termin. Igraču sa nalogom pošalji poziv, na koji on odgovara u aplikaciji. Za osobu bez naloga unesi ime i lokaciju i sačuvaj ručni termin; cenu dodaj po potrebi." },
      ],
      note: "Radne dane i zahteve vodiš u rasporedu. Detaljna statistika je odvojena funkcionalnost dostupna uz Coach Pro.",
      hero: { caption: "Raspored → Edit pored Radni dani", alt: "Originalni Tennect iOS raspored trenera sa radnim danima i opcijom uređivanja" },
      evidence: {
        title: "Od radnog dana do potvrđenog zahteva.",
        copy: "Pogledaj originalne ekrane za uključivanje radnih dana, dodavanje perioda i obradu zahteva igrača.",
        screens: [
          { caption: "Uredi radne dane", alt: "Originalni iOS ekran na kome trener uključuje radne dane" },
          { caption: "Dodaj periode, terene i trajanje", alt: "Originalni iOS ekran za periode rada, terene i trajanje termina trenera" },
          { caption: "Potvrdi ili odbij zahtev", alt: "Originalni iOS ekran zahteva za trening sa opcijama potvrde i odbijanja" },
        ],
      },
      faq: [
        { question: "Mogu li da upišem osobu koja nema aplikaciju?", answer: "Da. Ručno upiši ime i lokaciju dogovorenog treninga. Osobi se ne pravi nalog; termin ostaje zabeležen u tvom rasporedu." },
        { question: "Da li je moj poziv igraču odmah potvrđen?", answer: "Poziv igraču koji ima Tennect čeka njegov odgovor. Razlikuj pozive i zahteve na čekanju od potvrđenih termina i ručnih unosa." },
      ],
      featureLink: "Pogledaj dostupnost i raspored za trenere",
      cta: { title: "Tvoj raspored. Na jednom mestu.", copy: "Preuzmi Tennect, podesi trenerski profil i organizuj naredne treninge." },
    },
  },
} satisfies TennisGuidesContent;
