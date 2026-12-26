"use client";

import { useEffect, useState } from "react";
import { useAuth } from "@/hooks/useMockAuth";

type Notice = {
  id: number;
  title: string;
  body: string;
  createdAt: string;
};

export function LobbyInbox() {
  const { user } = useAuth();
  const [items, setItems] = useState<Notice[]>([]);

  useEffect(() => {
    if (!user) return;
    void (async () => {
      const res = await fetch("/api/me/notifications", { credentials: "include" });
      if (!res.ok) return;
      const data = await res.json();
      setItems(data.notifications ?? []);
      await fetch("/api/me/notifications", { method: "PATCH", credentials: "include" });
    })();
  }, [user]);

  if (!user) return null;

  return (
    <section className="mt-8 px-4">
      <h2 className="text-xs tracking-[0.25em] text-lobby-red-soft uppercase">Lobby</h2>
      {items.length === 0 ? (
        <p className="mt-3 text-sm text-galaxy-muted">Brak nowych komunikatów z lobby.</p>
      ) : (
        <ul className="mt-3 space-y-3">
          {items.map((item) => (
            <li key={item.id} className="rounded-2xl border border-white/10 p-3 text-sm">
              <p className="text-white">{item.title}</p>
              <p className="mt-1 text-galaxy-muted">{item.body}</p>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
