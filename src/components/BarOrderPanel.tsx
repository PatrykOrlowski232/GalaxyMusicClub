"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { barMenu, type BarMenuItem } from "@/data/bar-menu";
import { useAuth } from "@/hooks/useMockAuth";
import { useLocale } from "@/hooks/useLocale";
import { applyBarDiscount, barItemPricePln, priceBarCart } from "@/lib/bar-order";

type Destination = {
  kind: "lobby" | "reservation";
  id: number;
  label: string;
  tableLabel: string | null;
};

type Cart = Record<string, number>;

const catalog = Object.values(barMenu).flat();

function itemById(id: string): BarMenuItem | undefined {
  return catalog.find((item) => item.id === id);
}

export function BarOrderPanel({
  cart,
  onAdd,
  onChangeQty,
}: {
  cart: Cart;
  onAdd: (id: string) => void;
  onChangeQty: (id: string, quantity: number) => void;
}) {
  const { t } = useLocale();
  const { user, ready } = useAuth();
  const [destinations, setDestinations] = useState<Destination[]>([]);
  const [newsletter, setNewsletter] = useState(false);
  const [destinationKey, setDestinationKey] = useState("");
  const [tableLabel, setTableLabel] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [contextReady, setContextReady] = useState(false);

  useEffect(() => {
    if (!ready || !user) return;
    void fetch("/api/bar/context", { credentials: "include" })
      .then(async (res) => {
        const data = await res.json();
        if (!res.ok) throw new Error(data.error ?? "error");
        const next = (data.destinations ?? []) as Destination[];
        setDestinations(next);
        setNewsletter(Boolean(data.newsletter));
        if (next[0]) setDestinationKey(`${next[0].kind}:${next[0].id}`);
      })
      .catch(() => {
        setDestinations([]);
      })
      .finally(() => setContextReady(true));
  }, [ready, user]);

  const selected = destinations.find((item) => `${item.kind}:${item.id}` === destinationKey);
  const lines = useMemo(
    () =>
      Object.entries(cart)
        .filter(([, quantity]) => quantity > 0)
        .map(([id, quantity]) => ({ id, quantity })),
    [cart],
  );

  const priced = useMemo(() => {
    if (lines.length === 0) return null;
    try {
      return priceBarCart(lines);
    } catch {
      return null;
    }
  }, [lines]);

  const money = priced ? applyBarDiscount(priced.subtotal, newsletter) : null;
  const canOrder = Boolean(user && destinations.length > 0);

  async function pay() {
    if (!selected || !priced) return;
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/bar/checkout", {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items: lines,
          destinationKind: selected.kind,
          destinationId: selected.id,
          tableLabel: selected.kind === "lobby" ? tableLabel : selected.tableLabel,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error ?? "Nie udało się rozpocząć płatności.");
        return;
      }
      if (data.url) window.location.href = data.url;
    } catch {
      setError("Błąd połączenia.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mt-8 border-t border-white/10 pt-7">
      <h2 className="text-center font-[family-name:var(--font-display)] text-3xl tracking-[0.22em] text-[#3ee0d0] uppercase sm:text-4xl sm:tracking-[0.28em]">
        {t.bar.orderTitle}
      </h2>
      <p className="mt-3 text-center text-sm text-white/45">{t.bar.orderHint}</p>

      {!ready || (user && !contextReady) ? (
        <p className="mt-5 text-center text-sm text-white/45">Ładowanie…</p>
      ) : !user ? (
        <div className="mt-5 text-center">
          <p className="text-[17px] text-white">{t.bar.orderNeedLogin}</p>
          <Link
            href="/app/konto"
            className="mt-4 inline-block rounded-full bg-white px-4 py-1.5 text-sm text-black"
          >
            {t.bar.orderLogin}
          </Link>
        </div>
      ) : destinations.length === 0 ? (
        <p className="mt-5 text-center text-[17px] text-white">{t.bar.orderNeedAccess}</p>
      ) : (
        <>
          <p className="mt-5 text-center text-sm text-white/45">{t.bar.destination}</p>
          <div className="mt-3 flex justify-start gap-1.5 overflow-x-auto pb-1 sm:justify-center sm:gap-2">
            {destinations.map((item) => {
              const key = `${item.kind}:${item.id}`;
              const active = destinationKey === key;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => setDestinationKey(key)}
                  className={[
                    "shrink-0 rounded-full px-2.5 py-1 text-xs transition sm:px-3.5 sm:py-1.5 sm:text-sm",
                    active
                      ? "bg-white text-black"
                      : "bg-[#1a1d24] text-white/80 hover:text-white",
                  ].join(" ")}
                >
                  {item.kind === "lobby" ? t.bar.orderLobby : t.bar.orderReservation}: {item.label}
                </button>
              );
            })}
          </div>

          {selected?.kind === "lobby" ? (
            <label className="mt-5 flex items-baseline justify-between gap-3 border-t border-white/10 py-4">
              <span className="text-[17px] text-white">{t.bar.table}</span>
              <input
                value={tableLabel}
                onChange={(event) => setTableLabel(event.target.value)}
                placeholder={t.bar.tablePlaceholder}
                className="w-28 rounded-full bg-[#1a1d24] px-3 py-1.5 text-right text-sm text-white outline-none placeholder:text-white/35"
              />
            </label>
          ) : selected ? (
            <div className="mt-5 flex items-baseline justify-between gap-3 border-t border-white/10 py-4">
              <span className="text-[17px] text-white">{t.bar.table}</span>
              <span className="text-base text-[#3ee0d0]">{selected.tableLabel}</span>
            </div>
          ) : null}

          <div className="mt-1">
            <p className="border-t border-white/10 pt-4 text-[17px] text-white">{t.bar.cart}</p>
            {lines.length === 0 ? (
              <p className="py-4 text-sm text-white/45">{t.bar.emptyCart}</p>
            ) : (
              <ul>
                {lines.map((line) => {
                  const item = itemById(line.id);
                  if (!item) return null;
                  return (
                    <li
                      key={line.id}
                      className="flex items-baseline justify-between gap-3 border-t border-white/10 py-4"
                    >
                      <span className="min-w-0 text-[17px] text-white">{item.name}</span>
                      <span className="flex shrink-0 items-center gap-3 text-base">
                        <button
                          type="button"
                          onClick={() => onChangeQty(line.id, line.quantity - 1)}
                          className="flex h-7 w-7 items-center justify-center rounded-full bg-[#1a1d24] text-white/80"
                        >
                          −
                        </button>
                        <span className="min-w-4 text-center text-white">{line.quantity}</span>
                        <button
                          type="button"
                          onClick={() => onAdd(line.id)}
                          className="flex h-7 w-7 items-center justify-center rounded-full bg-[#1a1d24] text-white/80"
                        >
                          +
                        </button>
                        <span className="min-w-12 text-right text-[#3ee0d0]">
                          {barItemPricePln(item) * line.quantity} zł
                        </span>
                      </span>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>

          {money ? (
            <div className="border-t border-white/10">
              {money.discount > 0 ? (
                <div className="flex items-baseline justify-between gap-3 py-4">
                  <span className="text-[17px] text-white">{t.bar.discount}</span>
                  <span className="text-base text-[#3ee0d0]">−{money.discount.toFixed(2)} zł</span>
                </div>
              ) : null}
              <div className="flex items-baseline justify-between gap-3 border-t border-white/10 py-4">
                <span className="text-[17px] text-white">{t.bar.total}</span>
                <span className="text-base text-[#3ee0d0]">{money.total.toFixed(2)} zł</span>
              </div>
            </div>
          ) : null}

          {error ? <p className="mt-2 text-center text-sm text-rose-300">{error}</p> : null}

          <button
            type="button"
            disabled={!canOrder || !priced || loading || (selected?.kind === "lobby" && !tableLabel.trim())}
            onClick={() => void pay()}
            className="mt-2 w-full rounded-full bg-white py-2.5 text-sm text-black disabled:bg-white/40"
          >
            {loading ? t.bar.paying : t.bar.pay}
          </button>
        </>
      )}
    </div>
  );
}
