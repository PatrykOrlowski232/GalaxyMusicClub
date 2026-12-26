import type { LobbyCategory } from "@/lib/lobbies";

export function lobbyCategoryLabel(
  category: LobbyCategory,
  locale: "pl" | "en" | "es" = "pl",
) {
  const labels = {
    pl: {
      social: "Social",
      party: "Party",
      blind_date: "Blind Date",
      international: "International",
    },
    en: {
      social: "Social",
      party: "Party",
      blind_date: "Blind Date",
      international: "International",
    },
    es: {
      social: "Social",
      party: "Party",
      blind_date: "Blind Date",
      international: "International",
    },
  } as const;
  return labels[locale][category];
}

export function LobbyTypeIcon({ category }: { category: LobbyCategory }) {
  const path =
    category === "party"
      ? "M4 18h16M7 18V9l5-4 5 4v9M9 13h6"
      : category === "blind_date"
        ? "M12 20s-7-4.4-7-9a4 4 0 0 1 7-2 4 4 0 0 1 7 2c0 4.6-7 9-7 9Z"
        : category === "international"
          ? "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Zm0 0c2.5 2.4 4 5.6 4 9s-1.5 6.6-4 9c-2.5-2.4-4-5.6-4-9s1.5-6.6 4-9ZM3 12h18"
          : "M8 11a3 3 0 1 0-3-3 3 3 0 0 0 3 3Zm8 0a3 3 0 1 0-3-3 3 3 0 0 0 3 3ZM4 19c.6-2.4 2.6-4 5-4s4.4 1.6 5 4m2 0c.4-1.6 1.6-3 3.5-3 1.7 0 3.1 1.1 3.5 3";

  return (
    <svg viewBox="0 0 24 24" className="size-4 fill-none stroke-current" aria-hidden>
      <path d={path} strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
