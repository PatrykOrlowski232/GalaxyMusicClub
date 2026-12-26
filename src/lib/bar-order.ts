import { barMenu, type BarMenuItem } from "@/data/bar-menu";

export const BAR_NEWSLETTER_DISCOUNT = 0.1;
export const BAR_ORDER_MAX_QTY = 20;
export const BAR_ORDER_MAX_LINES = 20;
export const BAR_ACTIVE_AFTER_START_MS = 10 * 60 * 60 * 1000;

export type BarCartLine = {
  id: string;
  quantity: number;
};

export type PricedBarLine = {
  id: string;
  name: string;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
};

const catalog = new Map<string, BarMenuItem>(
  Object.values(barMenu)
    .flat()
    .map((item) => [item.id, item]),
);

export function barItemPricePln(item: BarMenuItem): number {
  const value = Number(item.price.replace(/[^\d]/g, ""));
  return Number.isFinite(value) ? value : 0;
}

export function getBarMenuItem(id: string): BarMenuItem | null {
  return catalog.get(id) ?? null;
}

export function roundPln(value: number): number {
  return Math.round(value * 100) / 100;
}

export function priceBarCart(lines: BarCartLine[]): {
  items: PricedBarLine[];
  subtotal: number;
} {
  if (!Array.isArray(lines) || lines.length === 0) {
    throw new Error("Dodaj przynajmniej jedną pozycję z menu.");
  }
  if (lines.length > BAR_ORDER_MAX_LINES) {
    throw new Error("Za dużo pozycji w zamówieniu.");
  }

  const merged = new Map<string, number>();
  for (const line of lines) {
    const id = String(line.id ?? "").trim();
    const quantity = Number(line.quantity);
    if (!id) throw new Error("Nieprawidłowa pozycja menu.");
    if (!Number.isInteger(quantity) || quantity < 1 || quantity > BAR_ORDER_MAX_QTY) {
      throw new Error("Ilość musi być od 1 do 20.");
    }
    merged.set(id, (merged.get(id) ?? 0) + quantity);
  }

  const items: PricedBarLine[] = [];
  for (const [id, quantity] of merged) {
    if (quantity > BAR_ORDER_MAX_QTY) {
      throw new Error("Ilość musi być od 1 do 20.");
    }
    const item = getBarMenuItem(id);
    if (!item) throw new Error("Ta pozycja nie jest w menu baru.");
    const unitPrice = barItemPricePln(item);
    if (!(unitPrice > 0)) throw new Error("Pozycja nie ma ceny.");
    items.push({
      id,
      name: item.name,
      quantity,
      unitPrice,
      totalPrice: roundPln(unitPrice * quantity),
    });
  }

  const subtotal = roundPln(items.reduce((sum, item) => sum + item.totalPrice, 0));
  return { items, subtotal };
}

export function applyBarDiscount(subtotal: number, newsletter: boolean) {
  const discount = newsletter ? roundPln(subtotal * BAR_NEWSLETTER_DISCOUNT) : 0;
  return {
    discount,
    total: roundPln(subtotal - discount),
  };
}

export function normalizeTableLabel(value: string): string {
  const label = value.replace(/\s+/g, " ").trim();
  if (label.length < 1 || label.length > 40) {
    throw new Error("Podaj numer stolika (do 40 znaków).");
  }
  if (!/^[\p{L}\p{N} .,_/-]+$/u.test(label)) {
    throw new Error("Numer stolika zawiera niedozwolone znaki.");
  }
  return label;
}

export function isBarDestinationActive(startsAt: Date | string, now: Date): boolean {
  const start = startsAt instanceof Date ? startsAt : new Date(startsAt);
  if (Number.isNaN(start.getTime())) return false;
  return start.getTime() + BAR_ACTIVE_AFTER_START_MS >= now.getTime();
}
