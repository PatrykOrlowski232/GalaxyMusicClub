import { describe, expect, it } from "vitest";
import {
  applyBarDiscount,
  isBarDestinationActive,
  normalizeTableLabel,
  priceBarCart,
} from "@/lib/bar-order";

describe("priceBarCart", () => {
  it("liczy pozycje z menu po stronie serwera", () => {
    const priced = priceBarCart([
      { id: "mojito", quantity: 2 },
      { id: "water", quantity: 1 },
    ]);
    expect(priced.subtotal).toBe(59);
    expect(priced.items).toHaveLength(2);
  });

  it("odrzuca nieznaną pozycję", () => {
    expect(() => priceBarCart([{ id: "nie-ma", quantity: 1 }])).toThrow(
      "Ta pozycja nie jest w menu baru.",
    );
  });
});

describe("applyBarDiscount", () => {
  it("daje 10% członkom newslettera", () => {
    expect(applyBarDiscount(100, true)).toEqual({ discount: 10, total: 90 });
    expect(applyBarDiscount(100, false)).toEqual({ discount: 0, total: 100 });
  });
});

describe("normalizeTableLabel", () => {
  it("przyjmuje numer stolika", () => {
    expect(normalizeTableLabel("  S1  ")).toBe("S1");
  });

  it("odrzuca pusty numer", () => {
    expect(() => normalizeTableLabel("   ")).toThrow("Podaj numer stolika");
  });
});

describe("isBarDestinationActive", () => {
  it("uznaje lobby za aktywne w trakcie nocy", () => {
    const start = new Date("2026-12-26T22:00:00.000Z");
    const during = new Date("2026-12-27T04:00:00.000Z");
    const later = new Date("2026-12-27T09:00:00.000Z");
    expect(isBarDestinationActive(start, during)).toBe(true);
    expect(isBarDestinationActive(start, later)).toBe(false);
  });
});
