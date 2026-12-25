export type Promotion = {
  id: string;
  title: string;
  description: string;
  validUntil: string;
  badge: string;
  linkHref?: string;
  linkLabel?: string;
};

export const promotions: Promotion[] = [
  {
    id: "early-bird",
    title: "Early Bird For Ladies",
    description:
      "Kobiety do godziny 23:00 wchodzą z dodatkową zniżką. Obowiązuje na wybrane eventy — szczegóły na drzwiach i przy zakupie biletu.",
    validUntil: "2026-12-31",
    badge: "Do 23:00",
  },
  {
    id: "erasmus-friendly",
    title: "Erasmus Friendly",
    description:
      "Członkowie wymiany studenckiej Erasmus mają przygotowany szereg promocji. W razie pytań napisz na Instagram.",
    validUntil: "2026-12-31",
    badge: "Studenci",
    linkHref: "https://www.instagram.com/galaxymusicclub/",
    linkLabel: "@galaxymusicclub",
  },
  {
    id: "online-ticket",
    title: "Bilet online",
    description:
      "Przy zakupie biletu online — dodatkowo darmowy shot na starcie oraz gwarancja ceny całą noc. Oferta do końca października.",
    validUntil: "2026-10-31",
    badge: "Online",
  },
  {
    id: "newsletter",
    title: "Newsletter",
    description:
      "Członkowie newslettera mają dodatkowe 10% zniżki na bar. Zapisz się w koncie lub na stronie — zniżka po okazaniu statusu w klubie.",
    validUntil: "2026-12-31",
    badge: "−10% bar",
  },
  {
    id: "birthday",
    title: "Urodziny w Galaxy",
    description:
      "W dniu urodzin — free entry do 00:00 oraz drink powitalny. Wymagany dokument tożsamości i wcześniejsze zgłoszenie w recepcji.",
    validUntil: "2026-12-31",
    badge: "Dla gości 18+",
  },
  {
    id: "student-thursday",
    title: "Student Thursday",
    description:
      "W czwartki legitymacja studencka = zniżka na wejście. Nie łączy się z innymi promocjami bez zgody obsługi.",
    validUntil: "2026-11-30",
    badge: "Czwartki",
  },
  {
    id: "promoter-bonus",
    title: "Bonus promotorski",
    description:
      "Wejście z aktywnym kodem promotora może uprawniać do preferencyjnych warunków — szczegóły u promotora i na recepcji.",
    validUntil: "2026-12-31",
    badge: "Program",
  },
];
