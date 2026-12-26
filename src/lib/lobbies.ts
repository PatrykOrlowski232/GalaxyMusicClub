export const LOBBY_CATEGORIES = [
  "social",
  "party",
  "blind_date",
  "international",
] as const;
export type LobbyCategory = (typeof LOBBY_CATEGORIES)[number];

export const LOBBY_STATUSES = [
  "OPEN",
  "READY",
  "FULL",
  "CONFIRMED",
  "LIVE",
  "COMPLETED",
  "CANCELLED",
] as const;
export type LobbyStatus = (typeof LOBBY_STATUSES)[number];

const LEGACY_CATEGORIES: Record<string, LobbyCategory> = {
  integration: "social",
  dating: "blind_date",
};

export function normalizeLobbyCategory(value: string): LobbyCategory | null {
  if ((LOBBY_CATEGORIES as readonly string[]).includes(value)) {
    return value as LobbyCategory;
  }
  return LEGACY_CATEGORIES[value] ?? null;
}

export function isLobbyCategory(value: string): value is LobbyCategory {
  return normalizeLobbyCategory(value) != null;
}

/** Cena na osobę przy pełnej grupie — butelka dzielona równo. */
export function lobbyPricePerPerson(drinkPrice: number, capacity: number): number {
  if (!(capacity > 0) || !Number.isFinite(drinkPrice)) return 0;
  return Math.round((drinkPrice / capacity) * 100) / 100;
}

export function applyLobbyDiscount(amount: number, percentOff: number): number {
  if (!(amount > 0) || !(percentOff > 0)) return amount;
  const next = amount * (1 - Math.min(percentOff, 90) / 100);
  return Math.round(next * 100) / 100;
}

export function formatLobbyPrice(amount: number): string {
  return `${amount.toFixed(2).replace(".", ",")} zł`;
}

export function resolveLobbyStatus(input: {
  stored?: string | null;
  cancelledAt?: Date | string | null;
  confirmedAt?: Date | string | null;
  startsAt: string;
  occupied: number;
  minCapacity: number;
  capacity: number;
  now?: Date;
}): LobbyStatus {
  if (input.cancelledAt || input.stored === "CANCELLED") return "CANCELLED";
  const now = input.now ?? new Date();
  const start = new Date(input.startsAt).getTime();
  const liveUntil = start + 6 * 60 * 60 * 1000;
  if (now.getTime() >= liveUntil) return "COMPLETED";
  if (now.getTime() >= start) return "LIVE";
  if (input.occupied >= input.capacity) return "FULL";
  if (input.confirmedAt || input.stored === "CONFIRMED") return "CONFIRMED";
  if (input.occupied >= input.minCapacity) return "READY";
  return "OPEN";
}

export function hoursUntilLobby(startsAt: string, now = new Date()): number {
  return (new Date(startsAt).getTime() - now.getTime()) / 36e5;
}

export function canRefundLobbyLeave(startsAt: string, now = new Date()): boolean {
  return hoursUntilLobby(startsAt, now) >= 24;
}

const WEEKDAYS_PL = [
  "Niedziela",
  "Poniedziałek",
  "Wtorek",
  "Środa",
  "Czwartek",
  "Piątek",
  "Sobota",
] as const;

const WEEKDAYS_EN = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
] as const;

const WEEKDAYS_ES = [
  "Domingo",
  "Lunes",
  "Martes",
  "Miércoles",
  "Jueves",
  "Viernes",
  "Sábado",
] as const;

export function formatLobbyWhen(
  iso: string,
  locale: "pl" | "en" | "es" = "pl",
): string {
  const d = new Date(iso);
  const weekday =
    locale === "en"
      ? WEEKDAYS_EN[d.getUTCDay()]
      : locale === "es"
        ? WEEKDAYS_ES[d.getUTCDay()]
        : WEEKDAYS_PL[d.getUTCDay()];
  const time = `${String(d.getUTCHours()).padStart(2, "0")}:${String(d.getUTCMinutes()).padStart(2, "0")}`;
  const day = String(d.getUTCDate()).padStart(2, "0");
  const month = String(d.getUTCMonth() + 1).padStart(2, "0");
  return `${weekday}, ${day}.${month} · ${time}`;
}

export function makeLobbyCode(prefix: string): string {
  const raw = `${prefix}${Math.random().toString(36).slice(2, 10)}`.toUpperCase();
  return raw.replace(/[^A-Z0-9]/g, "").slice(0, 12);
}
