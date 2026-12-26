import { describe, expect, it } from "vitest";
import {
  applyLobbyDiscount,
  canRefundLobbyLeave,
  formatLobbyWhen,
  isLobbyCategory,
  lobbyPricePerPerson,
  normalizeLobbyCategory,
  resolveLobbyStatus,
} from "@/lib/lobbies";
import { isCapacityAllowed } from "@/lib/lobby-product";

describe("lobbyPricePerPerson", () => {
  it("dzieli butelkę równo na pełną grupę", () => {
    expect(lobbyPricePerPerson(120, 5)).toBe(24);
    expect(lobbyPricePerPerson(120, 2)).toBe(60);
    expect(lobbyPricePerPerson(320, 8)).toBe(40);
    expect(lobbyPricePerPerson(110, 6)).toBe(18.33);
  });

  it("zwraca 0 przy nieprawidłowej pojemności", () => {
    expect(lobbyPricePerPerson(120, 0)).toBe(0);
  });
});

describe("isLobbyCategory", () => {
  it("akceptuje cztery rodzaje i stare nazwy", () => {
    expect(isLobbyCategory("social")).toBe(true);
    expect(isLobbyCategory("party")).toBe(true);
    expect(isLobbyCategory("blind_date")).toBe(true);
    expect(isLobbyCategory("international")).toBe(true);
    expect(normalizeLobbyCategory("integration")).toBe("social");
    expect(normalizeLobbyCategory("dating")).toBe("blind_date");
    expect(isLobbyCategory("vip")).toBe(false);
  });
});

describe("formatLobbyWhen", () => {
  it("pokazuje dzień tygodnia i godzinę ścienną", () => {
    expect(formatLobbyWhen("2026-12-26T22:00:00.000Z", "pl")).toBe("Sobota, 26.12 · 22:00");
  });
});

describe("resolveLobbyStatus", () => {
  it("ustawia READY po osiągnięciu minimum", () => {
    expect(
      resolveLobbyStatus({
        startsAt: "2026-12-31T22:00:00.000Z",
        occupied: 4,
        minCapacity: 4,
        capacity: 8,
        now: new Date("2026-12-26T12:00:00.000Z"),
      }),
    ).toBe("READY");
  });
});

describe("refunds and capacity", () => {
  it("daje zwrot do 24 h przed startem", () => {
    expect(
      canRefundLobbyLeave("2026-12-28T22:00:00.000Z", new Date("2026-12-27T21:00:00.000Z")),
    ).toBe(true);
    expect(
      canRefundLobbyLeave("2026-12-28T22:00:00.000Z", new Date("2026-12-28T10:00:00.000Z")),
    ).toBe(false);
  });

  it("pilnuje limitów rodzaju lobby", () => {
    expect(isCapacityAllowed("blind_date", 2)).toBe(true);
    expect(isCapacityAllowed("blind_date", 4)).toBe(false);
    expect(applyLobbyDiscount(40, 10)).toBe(36);
  });
});
