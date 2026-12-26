"use client";

import { usePathname, useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { lobbyCategoryLabel } from "@/components/LobbyTypeIcon";
import { useAuth } from "@/hooks/useMockAuth";
import { LOBBY_CATEGORIES, type LobbyCategory } from "@/lib/lobbies";
import { lobbyTypeLimits } from "@/lib/lobby-product";
import { galaxyAccountPath, galaxyLobbyDetailPath, isGalaxyAppPath } from "@/lib/pwa";

export function LobbyCreateForm() {
  const { user } = useAuth();
  const router = useRouter();
  const pathname = usePathname();
  const [category, setCategory] = useState<LobbyCategory>("social");
  const limits = lobbyTypeLimits(category);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!user) {
      router.push(galaxyAccountPath(pathname));
      return;
    }
    const form = new FormData(e.currentTarget);
    setBusy(true);
    setError(null);
    try {
      const res = await fetch("/api/lobbies", {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: String(form.get("title") ?? ""),
          description: String(form.get("description") ?? ""),
          criteria: String(form.get("criteria") ?? ""),
          category,
          startsAt: `${form.get("date")}T${form.get("time")}:00.000Z`,
          drinkName: String(form.get("drinkName") ?? "Wino"),
          drinkPrice: Number(form.get("drinkPrice") ?? 120),
          capacity: Number(form.get("capacity") ?? limits.max),
          minCapacity: Number(form.get("minCapacity") ?? limits.min),
          ageMin: form.get("ageMin") ? Number(form.get("ageMin")) : 18,
          ageMax: form.get("ageMax") ? Number(form.get("ageMax")) : null,
          language: String(form.get("language") ?? "pl"),
          musicPrefs: String(form.get("musicPrefs") ?? ""),
          budget: String(form.get("budget") ?? ""),
          tags: String(form.get("tags") ?? ""),
          visibility: form.get("visibility") === "private" ? "private" : "public",
          joinMode: form.get("joinMode") === "approval" ? "approval" : "auto",
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error ?? "Nie utworzono lobby.");
        return;
      }
      router.push(galaxyLobbyDetailPath(pathname, data.id));
    } catch {
      setError("Nie utworzono lobby.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <form onSubmit={(e) => void onSubmit(e)} className="mx-auto max-w-lg space-y-3 px-4 py-8 text-white">
      <p className="text-xs tracking-[0.3em] text-lobby-red-soft uppercase">Nowe lobby</p>
      <h1 className="font-[family-name:var(--font-display)] text-3xl tracking-wide">Utwórz grupę</h1>
      <input name="title" required placeholder="Nazwa lobby" className="w-full rounded-full border border-white/15 bg-black px-4 py-2 text-sm" />
      <select
        value={category}
        onChange={(e) => setCategory(e.target.value as LobbyCategory)}
        className="w-full rounded-full border border-white/15 bg-black px-4 py-2 text-sm"
      >
        {LOBBY_CATEGORIES.map((item) => (
          <option key={item} value={item}>
            {lobbyCategoryLabel(item)} · {lobbyTypeLimits(item).min}–{lobbyTypeLimits(item).max} os.
          </option>
        ))}
      </select>
      <div className="grid grid-cols-2 gap-2">
        <input name="date" type="date" required className="rounded-full border border-white/15 bg-black px-4 py-2 text-sm" />
        <input name="time" type="time" required defaultValue="22:00" className="rounded-full border border-white/15 bg-black px-4 py-2 text-sm" />
      </div>
      <div className="grid grid-cols-2 gap-2">
        <input name="capacity" type="number" min={limits.min} max={limits.max} defaultValue={limits.max} className="rounded-full border border-white/15 bg-black px-4 py-2 text-sm" />
        <input name="minCapacity" type="number" min={limits.min} max={limits.max} defaultValue={limits.min} className="rounded-full border border-white/15 bg-black px-4 py-2 text-sm" />
      </div>
      <div className="grid grid-cols-2 gap-2">
        <input name="drinkName" defaultValue="Wino" className="rounded-full border border-white/15 bg-black px-4 py-2 text-sm" />
        <input name="drinkPrice" type="number" defaultValue={120} className="rounded-full border border-white/15 bg-black px-4 py-2 text-sm" />
      </div>
      <div className="grid grid-cols-2 gap-2">
        <input name="ageMin" type="number" min={18} placeholder="Wiek od" className="rounded-full border border-white/15 bg-black px-4 py-2 text-sm" />
        <input name="ageMax" type="number" min={18} placeholder="Wiek do" className="rounded-full border border-white/15 bg-black px-4 py-2 text-sm" />
      </div>
      <select name="language" defaultValue="pl" className="w-full rounded-full border border-white/15 bg-black px-4 py-2 text-sm">
        <option value="pl">Polski</option>
        <option value="en">English</option>
        <option value="es">Español</option>
      </select>
      <input name="musicPrefs" placeholder="Preferencje muzyczne" className="w-full rounded-full border border-white/15 bg-black px-4 py-2 text-sm" />
      <input name="budget" placeholder="Orientacyjny budżet" className="w-full rounded-full border border-white/15 bg-black px-4 py-2 text-sm" />
      <input name="tags" placeholder="Tagi społecznościowe" className="w-full rounded-full border border-white/15 bg-black px-4 py-2 text-sm" />
      <textarea name="description" placeholder="Opis spotkania" className="w-full rounded-2xl border border-white/15 bg-black px-4 py-2 text-sm" />
      <textarea name="criteria" placeholder="Kryteria" className="w-full rounded-2xl border border-white/15 bg-black px-4 py-2 text-sm" />
      <select name="visibility" className="w-full rounded-full border border-white/15 bg-black px-4 py-2 text-sm">
        <option value="public">Publiczne</option>
        <option value="private">Prywatne</option>
      </select>
      <select name="joinMode" className="w-full rounded-full border border-white/15 bg-black px-4 py-2 text-sm">
        <option value="auto">Dołączanie automatyczne</option>
        <option value="approval">Za akceptacją</option>
      </select>
      {error ? <p className="text-sm text-rose-300">{error}</p> : null}
      <button type="submit" disabled={busy} className="w-full rounded-full bg-lobby-red py-3 text-sm font-semibold">
        {busy ? "Tworzenie…" : "Utwórz lobby"}
      </button>
      <p className="text-xs text-galaxy-muted">
        {isGalaxyAppPath(pathname) ? "Tworzysz lobby w aplikacji Galaxy." : "Tworzysz lobby na stronie Galaxy."}
      </p>
    </form>
  );
}
