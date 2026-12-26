"use client";

import { useState, type KeyboardEvent, type ReactNode } from "react";
import { useLocale } from "@/hooks/useLocale";

type FloorId = 1 | 2;

type ZoneProps = {
  id: string;
  label: string;
  selected: boolean;
  onSelect: (id: string, label: string) => void;
  children: ReactNode;
};

function Zone({ id, label, selected, onSelect, children }: ZoneProps) {
  function handleKey(event: KeyboardEvent<SVGGElement>) {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      onSelect(id, label);
    }
  }

  return (
    <g
      className="cursor-pointer"
      role="button"
      tabIndex={0}
      aria-pressed={selected}
      aria-label={label}
      onClick={() => onSelect(id, label)}
      onKeyDown={handleKey}
    >
      {children}
    </g>
  );
}

function FloorTwo({
  selectedId,
  onSelect,
  onSwitch,
}: {
  selectedId: string | null;
  onSelect: (id: string, label: string) => void;
  onSwitch: () => void;
}) {
  const stroke = (id: string) =>
    selectedId === id ? "#ffffff" : "rgba(255,255,255,0.25)";

  return (
    <svg viewBox="0 0 1024 560" className="block h-auto w-full" role="group" aria-label="Plan Piętra 2">
      <rect width="1024" height="560" fill="#07040f" />
      <text x="512" y="42" textAnchor="middle" fill="#f5f5f7" fontSize="28" fontFamily="Orbitron, sans-serif" letterSpacing="4">
        PIĘTRO 2
      </text>
      <line x1="40" y1="58" x2="984" y2="58" stroke="#e91e8c" strokeOpacity="0.7" />

      <Zone id="wc" label="WC" selected={selectedId === "wc"} onSelect={onSelect}>
        <rect x="28" y="88" width="130" height="150" rx="16" fill="#1a1228" stroke={stroke("wc")} strokeWidth={selectedId === "wc" ? 3 : 1} />
        <text x="93" y="150" textAnchor="middle" fill="#f5f5f7" fontSize="22">WC</text>
        <line x1="48" y1="168" x2="138" y2="168" stroke="#ffffff" strokeOpacity="0.2" />
        <text x="93" y="210" textAnchor="middle" fill="#f5f5f7" fontSize="22">WC</text>
      </Zone>

      <g className="cursor-pointer" onClick={onSwitch} role="button" tabIndex={0} aria-label="Przejdź na Piętro 1"
        onKeyDown={(event) => {
          if (event.key === "Enter" || event.key === " ") onSwitch();
        }}
      >
        <rect x="28" y="254" width="130" height="48" rx="12" fill="#e8c98a" />
        <text x="93" y="284" textAnchor="middle" fill="#1a1020" fontSize="16">← PIĘTRO 1</text>
      </g>

      <rect x="180" y="88" width="804" height="400" rx="18" fill="#2a0b39" stroke="#e91e8c" strokeOpacity="0.45" pointerEvents="none" />

      <Zone id="bar" label="Bar" selected={selectedId === "bar"} onSelect={onSelect}>
        <rect x="204" y="108" width="300" height="64" rx="12" fill="#c2186a" stroke={selectedId === "bar" ? "#ffffff" : "none"} strokeWidth="3" />
        <text x="354" y="148" textAnchor="middle" fill="#fff" fontSize="22">BAR</text>
      </Zone>

      <Zone id="l1" label="L1, max 12 os." selected={selectedId === "l1"} onSelect={onSelect}>
        <rect x="520" y="108" width="140" height="78" rx="12" fill="#e8c98a" stroke={selectedId === "l1" ? "#ffffff" : "none"} strokeWidth="3" />
        <text x="590" y="142" textAnchor="middle" fill="#1a1020" fontSize="20">L1</text>
        <text x="590" y="166" textAnchor="middle" fill="#1a1020" fontSize="12">MAX 12 OS.</text>
      </Zone>

      <Zone id="l2" label="L2, max 12 os." selected={selectedId === "l2"} onSelect={onSelect}>
        <rect x="676" y="108" width="140" height="78" rx="12" fill="#e8c98a" stroke={selectedId === "l2" ? "#ffffff" : "none"} strokeWidth="3" />
        <text x="746" y="142" textAnchor="middle" fill="#1a1020" fontSize="20">L2</text>
        <text x="746" y="166" textAnchor="middle" fill="#1a1020" fontSize="12">MAX 12 OS.</text>
      </Zone>

      <Zone id="l3" label="L3, max 12 os." selected={selectedId === "l3"} onSelect={onSelect}>
        <rect x="832" y="108" width="128" height="78" rx="12" fill="#e8c98a" stroke={selectedId === "l3" ? "#ffffff" : "none"} strokeWidth="3" />
        <text x="896" y="142" textAnchor="middle" fill="#1a1020" fontSize="20">L3</text>
        <text x="896" y="166" textAnchor="middle" fill="#1a1020" fontSize="12">MAX 12 OS.</text>
      </Zone>

      <Zone id="l4" label="L4, max 12 os." selected={selectedId === "l4"} onSelect={onSelect}>
        <rect x="832" y="202" width="128" height="78" rx="12" fill="#e8c98a" stroke={selectedId === "l4" ? "#ffffff" : "none"} strokeWidth="3" />
        <text x="896" y="236" textAnchor="middle" fill="#1a1020" fontSize="20">L4</text>
        <text x="896" y="260" textAnchor="middle" fill="#1a1020" fontSize="12">MAX 12 OS.</text>
      </Zone>

      <Zone id="parkiet" label="Parkiet, 180 m²" selected={selectedId === "parkiet"} onSelect={onSelect}>
        <rect x="250" y="230" width="500" height="110" rx="12" fill="transparent" />
        <text x="500" y="280" textAnchor="middle" fill="#f5f5f7" fontSize="32" fontFamily="Orbitron, sans-serif">PARKIET</text>
        <text x="500" y="312" textAnchor="middle" fill="#f5f5f7" fontSize="18">180 m²</text>
      </Zone>

      <Zone id="s1" label="S1, max 3 os." selected={selectedId === "s1"} onSelect={onSelect}>
        <rect x="280" y="360" width="190" height="78" rx="12" fill="#e56bb0" stroke={selectedId === "s1" ? "#ffffff" : "none"} strokeWidth="3" />
        <text x="375" y="394" textAnchor="middle" fill="#1a1020" fontSize="20">S1</text>
        <text x="375" y="418" textAnchor="middle" fill="#1a1020" fontSize="12">MAX 3 OS.</text>
      </Zone>

      <Zone id="s2" label="S2, max 3 os." selected={selectedId === "s2"} onSelect={onSelect}>
        <rect x="500" y="360" width="190" height="78" rx="12" fill="#e56bb0" stroke={selectedId === "s2" ? "#ffffff" : "none"} strokeWidth="3" />
        <text x="595" y="394" textAnchor="middle" fill="#1a1020" fontSize="20">S2</text>
        <text x="595" y="418" textAnchor="middle" fill="#1a1020" fontSize="12">MAX 3 OS.</text>
      </Zone>

      <Zone id="dj" label="DJ" selected={selectedId === "dj"} onSelect={onSelect}>
        <rect x="832" y="300" width="128" height="138" rx="12" fill="#1a1228" stroke={stroke("dj")} strokeWidth={selectedId === "dj" ? 3 : 1} />
        <text x="896" y="378" textAnchor="middle" fill="#f5f5f7" fontSize="22">DJ</text>
      </Zone>
    </svg>
  );
}

function FloorOne({
  selectedId,
  onSelect,
  onSwitch,
}: {
  selectedId: string | null;
  onSelect: (id: string, label: string) => void;
  onSwitch: () => void;
}) {
  const stroke = (id: string) =>
    selectedId === id ? "#ffffff" : "rgba(255,255,255,0.25)";

  return (
    <svg viewBox="0 0 1024 560" className="block h-auto w-full" role="group" aria-label="Plan Piętra 1">
      <rect width="1024" height="560" fill="#07040f" />
      <text x="512" y="42" textAnchor="middle" fill="#f5f5f7" fontSize="28" fontFamily="Orbitron, sans-serif" letterSpacing="4">
        PIĘTRO 1
      </text>
      <line x1="40" y1="58" x2="984" y2="58" stroke="#e91e8c" strokeOpacity="0.7" />

      <Zone id="wc" label="WC" selected={selectedId === "wc"} onSelect={onSelect}>
        <rect x="28" y="88" width="130" height="150" rx="16" fill="#1a1228" stroke={stroke("wc")} strokeWidth={selectedId === "wc" ? 3 : 1} />
        <text x="93" y="150" textAnchor="middle" fill="#f5f5f7" fontSize="22">WC</text>
        <line x1="48" y1="168" x2="138" y2="168" stroke="#ffffff" strokeOpacity="0.2" />
        <text x="93" y="210" textAnchor="middle" fill="#f5f5f7" fontSize="22">WC</text>
      </Zone>

      <g className="cursor-pointer" onClick={onSwitch} role="button" tabIndex={0} aria-label="Przejdź na Piętro 2"
        onKeyDown={(event) => {
          if (event.key === "Enter" || event.key === " ") onSwitch();
        }}
      >
        <rect x="28" y="254" width="130" height="48" rx="12" fill="#e8c98a" />
        <text x="93" y="284" textAnchor="middle" fill="#1a1020" fontSize="16">← PIĘTRO 2</text>
      </g>

      <rect x="180" y="88" width="804" height="400" rx="18" fill="#2a0b39" stroke="#e91e8c" strokeOpacity="0.45" pointerEvents="none" />

      <Zone id="parkiet" label="Parkiet, 280 m²" selected={selectedId === "parkiet"} onSelect={onSelect}>
        <rect x="320" y="190" width="360" height="80" rx="12" fill="transparent" />
        <text x="500" y="230" textAnchor="middle" fill="#f5f5f7" fontSize="28" fontFamily="Orbitron, sans-serif">PARKIET</text>
        <text x="500" y="256" textAnchor="middle" fill="#f5f5f7" fontSize="16">280 m²</text>
      </Zone>

      <Zone id="bar" label="Bar" selected={selectedId === "bar"} onSelect={onSelect}>
        <rect x="280" y="108" width="300" height="64" rx="12" fill="#c2186a" stroke={selectedId === "bar" ? "#ffffff" : "none"} strokeWidth="3" />
        <text x="430" y="148" textAnchor="middle" fill="#fff" fontSize="22">BAR</text>
      </Zone>

      <Zone id="dj" label="DJ" selected={selectedId === "dj"} onSelect={onSelect}>
        <rect x="600" y="108" width="180" height="64" rx="12" fill="#1a1228" stroke={stroke("dj")} strokeWidth={selectedId === "dj" ? 3 : 1} />
        <text x="690" y="148" textAnchor="middle" fill="#f5f5f7" fontSize="22">DJ</text>
      </Zone>

      <Zone id="l4" label="L4, max 12 os." selected={selectedId === "l4"} onSelect={onSelect}>
        <rect x="832" y="100" width="128" height="78" rx="12" fill="#e8c98a" stroke={selectedId === "l4" ? "#ffffff" : "none"} strokeWidth="3" />
        <text x="896" y="134" textAnchor="middle" fill="#1a1020" fontSize="20">L4</text>
        <text x="896" y="158" textAnchor="middle" fill="#1a1020" fontSize="12">MAX 12 OS.</text>
      </Zone>

      <Zone id="s4" label="S4, max 3 os." selected={selectedId === "s4"} onSelect={onSelect}>
        <rect x="204" y="190" width="78" height="78" rx="12" fill="#e56bb0" stroke={selectedId === "s4" ? "#ffffff" : "none"} strokeWidth="3" />
        <text x="243" y="224" textAnchor="middle" fill="#1a1020" fontSize="18">S4</text>
        <text x="243" y="246" textAnchor="middle" fill="#1a1020" fontSize="11">MAX 3 OS.</text>
      </Zone>

      <Zone id="l3" label="L3, max 12 os." selected={selectedId === "l3"} onSelect={onSelect}>
        <rect x="832" y="192" width="128" height="78" rx="12" fill="#e8c98a" stroke={selectedId === "l3" ? "#ffffff" : "none"} strokeWidth="3" />
        <text x="896" y="226" textAnchor="middle" fill="#1a1020" fontSize="20">L3</text>
        <text x="896" y="250" textAnchor="middle" fill="#1a1020" fontSize="12">MAX 12 OS.</text>
      </Zone>

      <Zone id="s1" label="S1, max 3 os." selected={selectedId === "s1"} onSelect={onSelect}>
        <circle cx="360" cy="300" r="46" fill="#e56bb0" stroke={selectedId === "s1" ? "#ffffff" : "none"} strokeWidth="3" />
        <text x="360" y="296" textAnchor="middle" fill="#1a1020" fontSize="18">S1</text>
        <text x="360" y="316" textAnchor="middle" fill="#1a1020" fontSize="11">MAX 3 OS.</text>
      </Zone>

      <Zone id="s2" label="S2, max 3 os." selected={selectedId === "s2"} onSelect={onSelect}>
        <circle cx="500" cy="300" r="46" fill="#e56bb0" stroke={selectedId === "s2" ? "#ffffff" : "none"} strokeWidth="3" />
        <text x="500" y="296" textAnchor="middle" fill="#1a1020" fontSize="18">S2</text>
        <text x="500" y="316" textAnchor="middle" fill="#1a1020" fontSize="11">MAX 3 OS.</text>
      </Zone>

      <Zone id="s3" label="S3, max 3 os." selected={selectedId === "s3"} onSelect={onSelect}>
        <circle cx="640" cy="300" r="46" fill="#e56bb0" stroke={selectedId === "s3" ? "#ffffff" : "none"} strokeWidth="3" />
        <text x="640" y="296" textAnchor="middle" fill="#1a1020" fontSize="18">S3</text>
        <text x="640" y="316" textAnchor="middle" fill="#1a1020" fontSize="11">MAX 3 OS.</text>
      </Zone>

      <Zone id="l2" label="L2, max 12 os." selected={selectedId === "l2"} onSelect={onSelect}>
        <rect x="832" y="284" width="128" height="78" rx="12" fill="#e8c98a" stroke={selectedId === "l2" ? "#ffffff" : "none"} strokeWidth="3" />
        <text x="896" y="318" textAnchor="middle" fill="#1a1020" fontSize="20">L2</text>
        <text x="896" y="342" textAnchor="middle" fill="#1a1020" fontSize="12">MAX 12 OS.</text>
      </Zone>

      <Zone id="vip" label="VIP, max 20 os." selected={selectedId === "vip"} onSelect={onSelect}>
        <rect x="204" y="380" width="230" height="84" rx="12" fill="#21152b" stroke={selectedId === "vip" ? "#ffffff" : "#e8c98a"} strokeWidth={selectedId === "vip" ? 3 : 1} />
        <text x="319" y="416" textAnchor="middle" fill="#f5f5f7" fontSize="22">VIP</text>
        <text x="319" y="442" textAnchor="middle" fill="#f5f5f7" fontSize="12">MAX 20 OS.</text>
      </Zone>

      <Zone id="l1" label="L1, max 16 os." selected={selectedId === "l1"} onSelect={onSelect}>
        <rect x="700" y="380" width="260" height="84" rx="12" fill="#e8c98a" stroke={selectedId === "l1" ? "#ffffff" : "none"} strokeWidth="3" />
        <text x="830" y="416" textAnchor="middle" fill="#1a1020" fontSize="22">L1</text>
        <text x="830" y="442" textAnchor="middle" fill="#1a1020" fontSize="12">MAX 16 OS.</text>
      </Zone>

      <Zone id="exit" label="Wyjście" selected={selectedId === "exit"} onSelect={onSelect}>
        <rect x="430" y="508" width="164" height="36" rx="8" fill="transparent" />
        <text x="512" y="532" textAnchor="middle" fill="#f5f5f7" fontSize="16">▼ WYJŚCIE</text>
      </Zone>
    </svg>
  );
}

export function ClubFloorMap({ compact = false }: { compact?: boolean }) {
  const { t } = useLocale();
  const [floor, setFloor] = useState<FloorId>(1);
  const [selected, setSelected] = useState<{ id: string; label: string } | null>(null);

  function selectFloor(next: FloorId) {
    setFloor(next);
    setSelected(null);
  }

  return (
    <section className={compact ? "" : "mt-10"}>
      {compact ? null : (
        <h2 className="font-[family-name:var(--font-display)] text-2xl tracking-wide">
          {t.venue.mapTitle}
        </h2>
      )}
      <div className={`${compact ? "" : "mt-4"} flex gap-2`}>
        {([1, 2] as const).map((id) => (
          <button
            key={id}
            type="button"
            onClick={() => selectFloor(id)}
            className={`border px-4 py-2 text-xs tracking-wider uppercase transition ${
              floor === id
                ? "border-galaxy-magenta text-galaxy-magenta"
                : "border-white/15 text-galaxy-muted hover:border-white/40 hover:text-white"
            }`}
          >
            Piętro {id}
          </button>
        ))}
      </div>
      <div className="mt-4 overflow-x-auto border border-white/10">
        <div className="min-w-[640px]">
          {floor === 1 ? (
            <FloorOne
              selectedId={selected?.id ?? null}
              onSelect={(id, label) => setSelected({ id, label })}
              onSwitch={() => selectFloor(2)}
            />
          ) : (
            <FloorTwo
              selectedId={selected?.id ?? null}
              onSelect={(id, label) => setSelected({ id, label })}
              onSwitch={() => selectFloor(1)}
            />
          )}
        </div>
      </div>
      <p className="mt-2 text-xs text-galaxy-muted sm:hidden">{t.venue.mapScroll}</p>
      <p className="mt-3 text-sm text-galaxy-muted">
        {selected ? t.venue.mapSelected(selected.label) : t.venue.mapHint}
      </p>
    </section>
  );
}
