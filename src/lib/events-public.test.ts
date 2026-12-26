import { describe, expect, it } from "vitest";
import { isPublicClubEvent } from "@/lib/public-events";
import { activePromotions } from "@/lib/promotions";

describe("isPublicClubEvent", () => {
  it("ukrywa testowe i zbyt krótkie nazwy", () => {
    expect(isPublicClubEvent({ title: "Hh" })).toBe(false);
    expect(isPublicClubEvent({ title: "Nowy" })).toBe(false);
    expect(isPublicClubEvent({ title: "Galaxy Night" })).toBe(true);
  });
});

describe("activePromotions", () => {
  it("pomija oferty po dacie ważności", () => {
    const active = activePromotions("2026-12-26", [
      {
        id: "old",
        title: "Stara",
        description: "x",
        validUntil: "2026-10-31",
        badge: "x",
      },
      {
        id: "live",
        title: "Aktualna",
        description: "x",
        validUntil: "2026-12-31",
        badge: "x",
      },
    ]);
    expect(active.map((item) => item.id)).toEqual(["live"]);
  });
});
