import type { LobbyCategory } from "@/lib/lobbies";

/** Ustalenia produktu Galaxy Lobby — etap 1 planu wdrożenia. */
export const LOBBY_PRODUCT = {
  types: ["social", "party", "blind_date", "international"] as const,
  limits: {
    social: { min: 4, max: 8 },
    party: { min: 4, max: 10 },
    blind_date: { min: 2, max: 2 },
    international: { min: 4, max: 8 },
  } satisfies Record<LobbyCategory, { min: number; max: number }>,
  nights: ["friday", "saturday"] as const,
  defaultStartHour: 22,
  packageItems: [
    "wspólna butelka dzielona na grupę",
    "darmowe wejście do klubu",
    "stolik dla grupy",
    "opieka Galaxy Host na miejscu",
  ],
  priceModel: "bottle_split" as const,
  cancelRefundHours: 24,
  checkoutHoldMinutes: 30,
  duties: {
    club: [
      "zapewnia stolik, wejście i bezpieczeństwo na miejscu",
      "weryfikuje pełnoletność przy wejściu",
      "wyznacza Galaxy Host",
      "anuluje spotkanie i zwraca opłaty, gdy grupa nie może się odbyć",
    ],
    organizer: [
      "tworzy lobby i pilnuje opisu oraz kryteriów",
      "komunikuje zmiany uczestnikom",
      "potwierdza grupę po osiągnięciu minimum",
    ],
    guest: [
      "podaje prawdziwe dane i ma ukończone 18 lat",
      "płaci udział przy dołączeniu",
      "szanuje zasady społeczności i regulamin klubu",
    ],
  },
} as const;

export function lobbyTypeLimits(category: LobbyCategory) {
  return LOBBY_PRODUCT.limits[category];
}

export function isCapacityAllowed(category: LobbyCategory, capacity: number) {
  const limits = lobbyTypeLimits(category);
  return Number.isInteger(capacity) && capacity >= limits.min && capacity <= limits.max;
}

export function defaultMinCapacity(category: LobbyCategory) {
  return lobbyTypeLimits(category).min;
}
