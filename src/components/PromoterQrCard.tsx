"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import QRCode from "qrcode";
import { formatEventDate } from "@/data/events";
import { eventWallDate } from "@/lib/datetime";

const BRAND = {
  black: "#000000",
  magenta: "#e91e8c",
  white: "#f5f5f7",
  muted: "#a898b0",
};

const LOGO_SRC = "/galaxy-logo.png";
const TAGLINE = "Zgarnij tańsze wejście i darmowego shota z moim kodem";
const NOTE = "Zeskanuj QR i kup bilet — z tym kodem dostaniesz specjalną zniżkę.";

type PosterOption = {
  id: number | string;
  title: string;
  dateLabel: string;
  graphicUrl: string;
};

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

type EventsApiItem = {
  id?: number;
  slug?: string;
  title: string;
  startsAt?: string;
  date?: string;
  graphicUrl?: string | null;
};

function isUpcoming(event: EventsApiItem): boolean {
  const at = event.startsAt
    ? new Date(event.startsAt).getTime()
    : event.date
      ? new Date(`${event.date}T00:00:00`).getTime()
      : NaN;
  return Number.isFinite(at) && at >= Date.now() - 12 * 60 * 60 * 1000;
}

function toPosterOptions(events: EventsApiItem[]): PosterOption[] {
  return events
    .filter((event) => isUpcoming(event) && Boolean(event.graphicUrl))
    .map((event) => {
      const date =
        event.startsAt != null
          ? eventWallDate(event.startsAt)
          : (event.date ?? "");
      return {
        id: `event-${event.id ?? event.slug ?? event.title}`,
        title: event.title,
        dateLabel: date ? formatEventDate(date) : "",
        graphicUrl: event.graphicUrl as string,
      };
    });
}

export function PromoterQrCard({
  code,
  salesUrl,
  commissionPercent,
}: {
  code: string;
  salesUrl: string;
  commissionPercent: number;
}) {
  const [dataUrl, setDataUrl] = useState<string | null>(null);
  const [flyerUrl, setFlyerUrl] = useState<string | null>(null);
  const [posters, setPosters] = useState<PosterOption[]>([]);
  const [selectedPosterId, setSelectedPosterId] = useState<string | null>(null);
  const [postersLoading, setPostersLoading] = useState(true);
  const printRef = useRef<HTMLDivElement>(null);

  const selectedPoster = useMemo(
    () => posters.find((p) => String(p.id) === selectedPosterId) ?? null,
    [posters, selectedPosterId],
  );

  useEffect(() => {
    let cancelled = false;
    void (async () => {
      setPostersLoading(true);
      try {
        const res = await fetch("/api/events");
        const data = (await res.json()) as { events?: EventsApiItem[] };
        if (cancelled) return;
        const options = toPosterOptions(data.events ?? []);
        setPosters(options);
        setSelectedPosterId((prev) => {
          if (prev && options.some((o) => String(o.id) === prev)) return prev;
          return options[0] ? String(options[0].id) : null;
        });
      } catch {
        if (!cancelled) setPosters([]);
      } finally {
        if (!cancelled) setPostersLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    let cancelled = false;
    void (async () => {
      const qr = await QRCode.toDataURL(salesUrl, {
        width: 420,
        margin: 2,
        color: { dark: "#000000", light: "#ffffff" },
        errorCorrectionLevel: "M",
      });
      if (cancelled) return;
      setDataUrl(qr);

      const flyer = await composeFlyerPng(
        qr,
        code,
        selectedPoster?.graphicUrl ?? null,
      );
      if (!cancelled) setFlyerUrl(flyer);
    })();
    return () => {
      cancelled = true;
    };
  }, [salesUrl, code, selectedPoster?.graphicUrl]);

  function shareOnFacebook() {
    const url = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(salesUrl)}`;
    window.open(url, "_blank", "noopener,noreferrer,width=600,height=480");
  }

  function printQr() {
    if (!dataUrl) return;
    const w = window.open("", "_blank", "width=520,height=820");
    if (!w) return;
    const origin = window.location.origin;
    const safeCode = escapeHtml(code);
    const posterSrc = selectedPoster
      ? selectedPoster.graphicUrl.startsWith("http")
        ? selectedPoster.graphicUrl
        : `${origin}${selectedPoster.graphicUrl}`
      : `${origin}${LOGO_SRC}`;
    const posterClass = selectedPoster ? "poster" : "logo";
    w.document.write(`<!doctype html>
<html lang="pl">
<head>
  <meta charset="utf-8" />
  <title>Galaxy QR · ${safeCode}</title>
  <style>
    @page { margin: 10mm; }
    * { box-sizing: border-box; }
    body {
      margin: 0;
      min-height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
      font-family: Arial, Helvetica, sans-serif;
      background: ${BRAND.black};
      color: ${BRAND.white};
    }
    .card {
      width: 100%;
      max-width: 420px;
      padding: 10px 0 12px;
      text-align: center;
      background: ${BRAND.black};
      overflow: hidden;
    }
    .header {
      padding: 8px 12px 12px;
      width: 100%;
    }
    .tagline {
      margin: 0 auto;
      width: 100%;
      font-size: 15px;
      font-weight: 700;
      letter-spacing: 0.01em;
      line-height: 1.25;
      text-align: center;
      color: ${BRAND.white};
    }
    .note {
      margin: 6px auto 0;
      width: 100%;
      font-size: 9px;
      line-height: 1.3;
      text-align: center;
      color: ${BRAND.muted};
    }
    .logo {
      display: block;
      margin: 18px auto 8px;
      height: 100px;
      width: auto;
    }
    .poster {
      display: block;
      margin: 14px auto 0;
      width: 100%;
      max-height: 480px;
      object-fit: contain;
      background: transparent;
    }
    .footer {
      padding: 10px 16px 4px;
    }
    .qr-wrap {
      margin: 0 auto 4px;
      padding: 4px;
      width: fit-content;
      background: #fff;
    }
    .qr-wrap img { display: block; width: 80px; height: 80px; }
    .code {
      margin-top: 4px;
      font-size: 11px;
      letter-spacing: 0.14em;
      font-weight: 700;
      color: ${BRAND.magenta};
    }
  </style>
</head>
<body>
  <div class="card">
    <div class="header">
      <p class="tagline">${TAGLINE}</p>
      <p class="note">${NOTE}</p>
    </div>
    <img class="${posterClass}" src="${escapeHtml(posterSrc)}" alt="${selectedPoster ? escapeHtml(selectedPoster.title) : "Galaxy Music Club Gdańsk"}" />
    <div class="footer">
      <div class="qr-wrap">
        <img src="${escapeHtml(dataUrl)}" alt="QR ${safeCode}" />
      </div>
      <div class="code">${safeCode}</div>
    </div>
  </div>
  <script>window.onload = function () { window.print(); }</script>
</body>
</html>`);
    w.document.close();
  }

  return (
    <div className="border border-white/10 p-6">
      <p className="text-xs tracking-wider text-galaxy-muted uppercase">
        QR sprzedaży
      </p>
      <p className="mt-2 text-sm text-galaxy-muted">
        Skan prowadzi do sprzedaży biletów z Twoim ID. Po udanej transakcji
        dostajesz <span className="text-galaxy-pink">{commissionPercent}%</span> na
        portfel promotora.
      </p>

      <div className="mt-6 grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(220px,280px)]">
        <div
          ref={printRef}
          className="overflow-hidden border border-white/15 bg-black"
        >
          <div className="flex flex-col items-center text-center">
            <div className="w-full px-3 pt-3 pb-1 text-center">
              <p className="w-full text-base font-bold leading-snug tracking-wide text-white sm:text-lg">
                {TAGLINE}
              </p>
              <p className="mt-1.5 w-full text-[10px] leading-snug text-galaxy-muted">
                {NOTE}
              </p>
            </div>

            {selectedPoster ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={selectedPoster.graphicUrl}
                alt={selectedPoster.title}
                className="mt-3 max-h-[26rem] w-full object-contain"
              />
            ) : (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={LOGO_SRC}
                alt="Galaxy Music Club Gdańsk"
                className="mt-5 h-28 w-auto"
              />
            )}

            <div className="w-full px-4 py-2.5">
              <div className="mx-auto w-fit bg-white p-1">
                {dataUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={dataUrl}
                    alt={`QR ${code}`}
                    className="h-[4.5rem] w-[4.5rem]"
                  />
                ) : (
                  <div className="flex h-[4.5rem] w-[4.5rem] items-center justify-center text-[10px] text-neutral-500">
                    QR…
                  </div>
                )}
              </div>
              <p className="mt-1.5 font-[family-name:var(--font-display)] text-xs tracking-[0.16em] text-galaxy-magenta">
                {code}
              </p>
            </div>
          </div>
        </div>

        <aside className="border border-white/10 p-4">
          <p className="text-xs tracking-wider text-galaxy-muted uppercase">
            Plakat wydarzenia
          </p>
          <p className="mt-2 text-xs leading-relaxed text-galaxy-muted">
            Wybierz plakat z nadchodzących eventów — trafi na podgląd, druk i PNG.
          </p>

          {postersLoading ? (
            <p className="mt-4 text-sm text-galaxy-muted">Ładowanie zdjęć…</p>
          ) : posters.length === 0 ? (
            <p className="mt-4 text-sm text-galaxy-muted">
              Brak zdjęć przy nadchodzących wydarzeniach. Dodaj plakat eventu w
              panelu admina.
            </p>
          ) : (
            <ul className="mt-4 grid max-h-[32rem] grid-cols-2 gap-2 overflow-y-auto sm:grid-cols-1">
              {posters.map((poster) => {
                const active = String(poster.id) === selectedPosterId;
                return (
                  <li key={String(poster.id)}>
                    <button
                      type="button"
                      onClick={() => setSelectedPosterId(String(poster.id))}
                      className={`w-full border text-left transition ${
                        active
                          ? "border-galaxy-magenta"
                          : "border-white/10 hover:border-white/30"
                      }`}
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={poster.graphicUrl}
                        alt={poster.title}
                        className="aspect-[3/4] w-full object-cover"
                      />
                      <span className="block space-y-0.5 p-2">
                        <span className="block truncate text-xs text-white">
                          {poster.title}
                        </span>
                        <span className="block text-[10px] tracking-wider text-galaxy-muted uppercase">
                          {poster.dateLabel || "Event"}
                        </span>
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </aside>
      </div>

      <div className="mt-4 flex flex-wrap gap-3">
        <button
          type="button"
          onClick={printQr}
          disabled={!dataUrl}
          className="galaxy-glow bg-white px-5 py-2.5 text-sm font-semibold tracking-wider text-black disabled:opacity-50"
        >
          Drukuj QR
        </button>
        {flyerUrl ? (
          <a
            href={flyerUrl}
            download={`galaxy-qr-${code}.png`}
            className="border border-white/20 px-5 py-2.5 text-sm tracking-wider transition hover:border-galaxy-magenta hover:text-galaxy-pink"
          >
            Pobierz PNG
          </a>
        ) : null}
        <button
          type="button"
          onClick={shareOnFacebook}
          className="inline-flex items-center gap-2 bg-[#1877F2] px-5 py-2.5 text-sm font-semibold tracking-wider text-white transition hover:bg-[#166fe5]"
          aria-label="Udostępnij na Facebooku"
        >
          <svg
            viewBox="0 0 24 24"
            className="size-4 shrink-0 fill-current"
            aria-hidden
          >
            <path d="M14 8.5h2.5V5.2c-.4-.1-1.6-.2-2.9-.2-2.9 0-4.9 1.8-4.9 5V13H6v3.7h2.7V24h3.6v-7.3H15l.5-3.7h-3.2V10.5c0-1.1.3-1.9 1.7-1.9z" />
          </svg>
          Facebook
        </button>
      </div>
    </div>
  );
}

async function composeFlyerPng(
  qrDataUrl: string,
  code: string,
  posterUrl: string | null,
): Promise<string> {
  const width = 720;
  const height = 960;
  const headerH = 120;
  const footerH = 132;
  const posterShiftY = 18; // plakat trochę w dół
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");
  if (!ctx) return qrDataUrl;

  ctx.fillStyle = BRAND.black;
  ctx.fillRect(0, 0, width, height);

  // Biały napis — większy, na całą szerokość, wyśrodkowany
  const sidePad = 28;
  ctx.textAlign = "center";
  ctx.fillStyle = BRAND.white;
  ctx.font = "700 28px Arial, sans-serif";
  const taglineBottom = wrapCenterReturn(
    ctx,
    TAGLINE,
    width / 2,
    36,
    width - sidePad * 2,
    34,
  );
  ctx.fillStyle = BRAND.muted;
  ctx.font = "400 13px Arial, sans-serif";
  wrapCenter(ctx, NOTE, width / 2, taglineBottom + 10, width - sidePad * 2, 16);

  const posterTop = headerH + posterShiftY;
  const posterAreaH = height - posterTop - footerH;

  if (posterUrl) {
    try {
      const poster = await loadImage(posterUrl);
      drawContainImage(ctx, poster, 0, posterTop, width, posterAreaH);
    } catch {
      await drawLogoFallback(ctx, width, posterAreaH, posterTop);
    }
  } else {
    await drawLogoFallback(ctx, width, posterAreaH, posterTop);
  }

  // QR + kod pod plakatem
  const qrImg = await loadImage(qrDataUrl);
  const qrSize = 96;
  const qrPad = 4;
  const qrX = (width - qrSize) / 2;
  const qrY = height - footerH + 8;
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(qrX - qrPad, qrY - qrPad, qrSize + qrPad * 2, qrSize + qrPad * 2);
  ctx.drawImage(qrImg, qrX, qrY, qrSize, qrSize);

  ctx.fillStyle = BRAND.magenta;
  ctx.font = "700 14px Arial, sans-serif";
  ctx.fillText(code, width / 2, qrY + qrSize + 18);

  return canvas.toDataURL("image/png");
}

async function drawLogoFallback(
  ctx: CanvasRenderingContext2D,
  width: number,
  areaH = 280,
  offsetY = 0,
) {
  try {
    const logo = await loadImage(LOGO_SRC);
    const logoH = Math.min(220, areaH * 0.45);
    const logoW = (logo.width / Math.max(logo.height, 1)) * logoH;
    ctx.drawImage(
      logo,
      (width - logoW) / 2,
      offsetY + Math.max(24, (areaH - logoH) / 2),
      logoW,
      logoH,
    );
  } catch {
    ctx.fillStyle = BRAND.white;
    ctx.font = "700 42px Arial, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("GALAXY", width / 2, offsetY + areaH / 2);
  }
}

/** Cały plakat widoczny (bez przycinania). */
function drawContainImage(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  x: number,
  y: number,
  w: number,
  h: number,
) {
  const scale = Math.min(w / img.width, h / img.height);
  const dw = img.width * scale;
  const dh = img.height * scale;
  const dx = x + (w - dw) / 2;
  const dy = y + (h - dh) / 2;
  ctx.drawImage(img, dx, dy, dw, dh);
}

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
}

function wrapCenter(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  maxWidth: number,
  lineHeight: number,
) {
  wrapCenterReturn(ctx, text, x, y, maxWidth, lineHeight);
}

/** Zwraca Y ostatniej linii (do układania kolejnego tekstu). */
function wrapCenterReturn(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  maxWidth: number,
  lineHeight: number,
): number {
  const words = text.split(" ");
  let line = "";
  let yy = y;
  for (const word of words) {
    const test = line ? `${line} ${word}` : word;
    if (ctx.measureText(test).width > maxWidth && line) {
      ctx.fillText(line, x, yy);
      line = word;
      yy += lineHeight;
    } else {
      line = test;
    }
  }
  if (line) {
    ctx.fillText(line, x, yy);
    return yy;
  }
  return y;
}
