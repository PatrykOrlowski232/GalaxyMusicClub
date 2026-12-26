"use client";

import { useState } from "react";
import { useLocale } from "@/hooks/useLocale";

type LoungeSpot = {
  id: number;
  name: string;
  levelName: string;
  available: boolean;
};

type FloorId = 1 | 2;

type MapSpot = {
  code: string;
  left: string;
  top: string;
  width: string;
  height: string;
  round?: boolean;
};

const FLOOR_2_SPOTS: MapSpot[] = [
  { code: "L1", left: "49.8%", top: "14.1%", width: "14.7%", height: "12.5%" },
  { code: "L2", left: "65.3%", top: "14.1%", width: "14.5%", height: "12.5%" },
  { code: "L3", left: "80.5%", top: "14.1%", width: "14.7%", height: "12.5%" },
  { code: "L4", left: "80.5%", top: "28.8%", width: "14.7%", height: "12.5%" },
  { code: "S1", left: "26.4%", top: "60.7%", width: "20.6%", height: "12.2%" },
  { code: "S2", left: "49.9%", top: "60.7%", width: "20.4%", height: "12.2%" },
];

const FLOOR_1_SPOTS: MapSpot[] = [
  { code: "L4", left: "81.5%", top: "14.1%", width: "13.7%", height: "12.5%" },
  { code: "L3", left: "81.5%", top: "28.8%", width: "13.7%", height: "12.5%" },
  { code: "L2", left: "81.5%", top: "43.5%", width: "13.7%", height: "12.5%" },
  { code: "L1", left: "68.6%", top: "59.5%", width: "26.6%", height: "13.4%" },
  { code: "S4", left: "16.9%", top: "26.1%", width: "8.9%", height: "12.2%" },
  { code: "S1", left: "32.9%", top: "42.9%", width: "8.9%", height: "13.7%", round: true },
  { code: "S2", left: "46.2%", top: "42.9%", width: "9.1%", height: "13.7%", round: true },
  { code: "S3", left: "59.7%", top: "42.9%", width: "8.9%", height: "13.7%", round: true },
  { code: "VIP", left: "17.5%", top: "59.2%", width: "23.8%", height: "13.7%" },
];

const FLOOR_SWITCH = {
  left: "1.8%",
  top: "41.4%",
  width: "12.8%",
  height: "7.2%",
};

export function loungeMapCode(name: string): string | null {
  const upper = name.trim().toUpperCase();
  if (/\bVIP\b/.test(upper)) return "VIP";
  const match = upper.match(/\b([LS])\s*([1-4])\b/);
  return match ? `${match[1]}${match[2]}` : null;
}

export function loungeFloor(levelName: string): FloorId | null {
  if (levelName.includes("1")) return 1;
  if (levelName.includes("2")) return 2;
  return null;
}

function spotKind(code: string): "lounge" | "table" | "vip" {
  if (code === "VIP") return "vip";
  return code.startsWith("S") ? "table" : "lounge";
}

function LockIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5 sm:h-6 sm:w-6" aria-hidden="true">
      <path
        fill="currentColor"
        d="M17 9h-1V7a4 4 0 0 0-8 0v2H7a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-8a2 2 0 0 0-2-2Zm-7-2a2 2 0 1 1 4 0v2h-4V7Zm3 9.7V18h-2v-1.3a1.5 1.5 0 1 1 2 0Z"
      />
    </svg>
  );
}

export function LoungeFloorPlan({
  lounges,
  selectedId,
  onSelect,
}: {
  lounges: LoungeSpot[];
  selectedId: number | null;
  onSelect: (id: number) => void;
}) {
  const { t } = useLocale();
  const [floor, setFloor] = useState<FloorId>(1);
  const spots = floor === 1 ? FLOOR_1_SPOTS : FLOOR_2_SPOTS;
  const byCode = new Map(
    lounges
      .filter((lounge) => loungeFloor(lounge.levelName) === floor)
      .map((lounge) => {
        const code = loungeMapCode(lounge.name);
        return code ? ([code, lounge] as const) : null;
      })
      .filter((entry): entry is readonly [string, LoungeSpot] => entry !== null),
  );

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-2">
        {([1, 2] as const).map((id) => (
          <button
            key={id}
            type="button"
            onClick={() => setFloor(id)}
            className={`border px-4 py-2 text-xs tracking-wider uppercase transition ${
              floor === id
                ? "border-galaxy-magenta text-galaxy-pink"
                : "border-white/15 text-galaxy-muted hover:border-white/40 hover:text-white"
            }`}
          >
            {t.eventPage.floorLabel(id)}
          </button>
        ))}
      </div>
      <p className="text-sm text-galaxy-muted">
        {t.eventPage.mapHint}
      </p>
      <div className="relative overflow-hidden border border-white/10 bg-[#07040f]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={floor === 1 ? "/pietro-1-plan.png" : "/pietro-2-plan.png"}
          alt={
            floor === 1
              ? "Plan Piętra 1: loże L1–L4, stoliki S1–S4, VIP, bar i DJ"
              : "Plan Piętra 2: loże L1–L4, stoliki S1–S2, bar, parkiet i DJ"
          }
          className="block h-auto w-full select-none"
          draggable={false}
        />
        <button
          type="button"
          aria-label={floor === 1 ? "Przejdź na Piętro 2" : "Przejdź na Piętro 1"}
          onClick={() => setFloor(floor === 1 ? 2 : 1)}
          className="absolute rounded-lg bg-transparent transition hover:bg-white/10 hover:ring-2 hover:ring-white/40"
          style={FLOOR_SWITCH}
        />
        {spots.map((spot) => {
          const lounge = byCode.get(spot.code);
          if (!lounge) return null;
          const reserved = !lounge.available;
          const selected = selectedId === lounge.id;
          const kind = spotKind(spot.code);
          const freeWord = kind === "table" ? "wolny" : "wolna";
          const takenWord = kind === "table" ? "zarezerwowany" : "zarezerwowana";
          const chosenWord = kind === "table" ? "wybrany" : "wybrana";
          return (
            <button
              key={`${floor}-${spot.code}`}
              type="button"
              disabled={reserved}
              aria-pressed={selected}
              aria-label={
                reserved
                  ? `Piętro ${floor}, ${spot.code}, ${takenWord}`
                  : `Piętro ${floor}, ${spot.code}, ${freeWord}${selected ? `, ${chosenWord}` : ""}`
              }
              onClick={() => onSelect(lounge.id)}
              className={`absolute transition ${spot.round ? "rounded-full" : "rounded-xl"} ${
                reserved
                  ? "cursor-not-allowed bg-black/55 grayscale"
                  : selected
                    ? "bg-galaxy-magenta/25 ring-2 ring-galaxy-pink"
                    : "bg-transparent hover:bg-white/10 hover:ring-2 hover:ring-white/50"
              }`}
              style={{
                left: spot.left,
                top: spot.top,
                width: spot.width,
                height: spot.height,
              }}
            >
              {reserved ? (
                <span className="flex h-full w-full items-center justify-center text-white/90">
                  <LockIcon />
                </span>
              ) : null}
            </button>
          );
        })}
      </div>
    </div>
  );
}
