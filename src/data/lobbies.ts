import type { LobbyCategory, LobbyStatus } from "@/lib/lobbies";

export type LobbyCard = {
  id: number;
  title: string;
  description: string;
  criteria: string;
  category: LobbyCategory;
  startsAt: string;
  drinkName: string;
  drinkPrice: number;
  capacity: number;
  minCapacity: number;
  occupied: number;
  freeEntry: boolean;
  pricePerPerson: number;
  joined: boolean;
  waitlisted: boolean;
  full: boolean;
  status: LobbyStatus;
  ageMin: number | null;
  ageMax: number | null;
  language: string | null;
  musicPrefs: string | null;
  budget: string | null;
  tags: string | null;
  visibility: "public" | "private";
  joinMode: "auto" | "approval";
  inviteCode: string | null;
  tableLabel: string | null;
  freeSeats: number;
};

function upcomingIso(weekday: number, hour: number): string {
  const now = new Date();
  const utcDay = now.getUTCDay();
  let delta = (weekday - utcDay + 7) % 7;
  const candidate = new Date(
    Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate() + delta, hour, 0, 0),
  );
  if (candidate.getTime() <= now.getTime()) {
    candidate.setUTCDate(candidate.getUTCDate() + 7);
  }
  return candidate.toISOString();
}

function mockCard(
  partial: Omit<
    LobbyCard,
    | "minCapacity"
    | "waitlisted"
    | "status"
    | "ageMin"
    | "ageMax"
    | "language"
    | "musicPrefs"
    | "budget"
    | "tags"
    | "visibility"
    | "joinMode"
    | "inviteCode"
    | "tableLabel"
    | "freeSeats"
  > &
    Partial<LobbyCard>,
): LobbyCard {
  return {
    minCapacity: partial.category === "blind_date" ? 2 : 4,
    waitlisted: false,
    status: "OPEN",
    ageMin: 18,
    ageMax: null,
    language: "pl",
    musicPrefs: null,
    budget: null,
    tags: null,
    visibility: "public",
    joinMode: "auto",
    inviteCode: null,
    tableLabel: null,
    freeSeats: Math.max(0, partial.capacity - partial.occupied),
    ...partial,
  };
}

/** Podgląd bez bazy — zgodny z kartami Galaxy Lobby. */
export const mockLobbies: LobbyCard[] = [
  mockCard({
    id: 1,
    title: "Friday Party",
    description:
      "Integracyjna noc przy winie. Poznaj ekipę, usiądź przy wspólnym stoliku i podziel butelkę.",
    criteria: "18+. Chęć poznania nowych osób. Udział w koszcie butelki przy dołączeniu.",
    category: "party",
    startsAt: upcomingIso(5, 22),
    drinkName: "Wino",
    drinkPrice: 120,
    capacity: 5,
    occupied: 3,
    freeEntry: true,
    pricePerPerson: 24,
    joined: false,
    full: false,
  }),
  mockCard({
    id: 2,
    title: "Blind Date",
    description: "Kameralne spotkanie we dwoje przy winie. Jedna osoba dołącza do Ciebie na miejscu.",
    criteria: "18+. Jedna osoba. Gotowość na randkę w klubie. Udział w koszcie butelki przy dołączeniu.",
    category: "blind_date",
    startsAt: upcomingIso(6, 21),
    drinkName: "Wino",
    drinkPrice: 120,
    capacity: 2,
    occupied: 1,
    freeEntry: true,
    pricePerPerson: 60,
    joined: false,
    full: false,
  }),
  mockCard({
    id: 3,
    title: "Meet New People",
    description: "Grupa na whisky dla osób, które chcą poznać nowych ludzi i spędzić noc razem.",
    criteria: "18+. Otwartość na rozmowę. Udział w koszcie butelki przy dołączeniu.",
    category: "social",
    startsAt: upcomingIso(6, 22),
    drinkName: "Whisky",
    drinkPrice: 320,
    capacity: 8,
    occupied: 4,
    freeEntry: true,
    pricePerPerson: 40,
    joined: false,
    full: false,
    status: "READY",
  }),
  mockCard({
    id: 4,
    title: "International Night",
    description:
      "Międzynarodowy wieczór przy prosecco. Grupa dla gości, którzy chcą poznać ludzi z różnych stron.",
    criteria: "18+. Otwartość na gości z różnych krajów. Udział w koszcie butelki przy dołączeniu.",
    category: "international",
    startsAt: upcomingIso(6, 23),
    drinkName: "Prosecco",
    drinkPrice: 110,
    capacity: 6,
    occupied: 2,
    freeEntry: true,
    pricePerPerson: 18.33,
    joined: false,
    full: false,
    language: "en",
  }),
];
