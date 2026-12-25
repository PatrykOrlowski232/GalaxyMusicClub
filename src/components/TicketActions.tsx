"use client";

import { useEffect, useState } from "react";
import QRCode from "qrcode";

type TicketView = {
  id: number;
  number: string;
  price: string;
  ticketType: string;
  eventTitle: string;
  eventStartsAt: string;
  isRealized: boolean;
  cancelledAt: string | null;
};

function formatWhen(iso: string) {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return new Intl.DateTimeFormat("pl-PL", {
    weekday: "short",
    day: "numeric",
    month: "long",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(d);
}

export function TicketActions({
  ticketId,
  ticketNumber,
}: {
  ticketId: number;
  ticketNumber: string;
}) {
  const [open, setOpen] = useState(false);
  const [ticket, setTicket] = useState<TicketView | null>(null);
  const [qr, setQr] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (!open) return;
    let cancelled = false;
    void (async () => {
      setBusy(true);
      setError(null);
      try {
        const res = await fetch(`/api/me/tickets/${ticketId}`, {
          credentials: "include",
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error ?? "Błąd biletu.");
        if (cancelled) return;
        setTicket(data.ticket as TicketView);
        const dataUrl = await QRCode.toDataURL(data.ticket.number, {
          width: 280,
          margin: 1,
          errorCorrectionLevel: "M",
        });
        if (!cancelled) setQr(dataUrl);
      } catch (err) {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : "Błąd.");
        }
      } finally {
        if (!cancelled) setBusy(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [open, ticketId]);

  async function downloadPdf() {
    setBusy(true);
    setError(null);
    try {
      const res = await fetch(`/api/me/tickets/${ticketId}/pdf`, {
        credentials: "include",
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error ?? "Nie udało się pobrać PDF.");
      }
      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `galaxy-bilet-${ticketNumber}.pdf`;
      a.click();
      URL.revokeObjectURL(url);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Błąd PDF.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      <div className="mt-3 flex flex-wrap gap-2 sm:mt-0 sm:justify-end">
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="border border-white/20 px-3 py-1.5 text-xs tracking-wider text-white transition hover:border-galaxy-magenta hover:text-galaxy-pink"
        >
          Podgląd
        </button>
        <button
          type="button"
          onClick={() => void downloadPdf()}
          disabled={busy}
          className="galaxy-glow bg-white px-3 py-1.5 text-xs font-semibold tracking-wider text-black disabled:opacity-50"
        >
          PDF
        </button>
      </div>

      {open ? (
        <div
          className="fixed inset-0 z-[80] flex items-center justify-center bg-black/80 px-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label="Podgląd biletu"
          onClick={() => setOpen(false)}
        >
          <div
            className="w-full max-w-md border border-white/15 bg-galaxy-void p-6 text-center"
            onClick={(e) => e.stopPropagation()}
          >
            <p className="text-xs tracking-[0.3em] text-galaxy-pink uppercase">
              Bilet
            </p>
            {busy && !ticket ? (
              <p className="mt-6 text-sm text-galaxy-muted">Ładowanie…</p>
            ) : error && !ticket ? (
              <p className="mt-6 text-sm text-rose-300">{error}</p>
            ) : ticket ? (
              <>
                <h3 className="mt-3 font-[family-name:var(--font-display)] text-2xl tracking-wide text-white">
                  {ticket.eventTitle}
                </h3>
                <p className="mt-2 text-sm text-galaxy-muted">
                  {formatWhen(ticket.eventStartsAt)}
                </p>
                <p className="mt-1 text-sm text-galaxy-muted">
                  {ticket.ticketType} · {ticket.price} zł
                </p>
                {qr ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={qr}
                    alt={`QR ${ticket.number}`}
                    className="mx-auto mt-6 h-48 w-48 bg-white p-2"
                  />
                ) : null}
                <p className="mt-4 font-[family-name:var(--font-display)] tracking-[0.12em] text-galaxy-pink">
                  {ticket.number}
                </p>
                {ticket.isRealized ? (
                  <p className="mt-2 text-xs text-rose-300 uppercase">
                    Zrealizowany
                  </p>
                ) : null}
              </>
            ) : null}

            {error && ticket ? (
              <p className="mt-3 text-xs text-rose-300">{error}</p>
            ) : null}

            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <button
                type="button"
                onClick={() => void downloadPdf()}
                disabled={busy}
                className="galaxy-glow bg-white px-5 py-2.5 text-sm font-semibold tracking-wider text-black disabled:opacity-50"
              >
                Pobierz PDF
              </button>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="border border-white/20 px-5 py-2.5 text-sm tracking-wider text-galaxy-muted hover:text-white"
              >
                Zamknij
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
