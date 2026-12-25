"use client";

import { useLocale } from "@/hooks/useLocale";

export function PromotersIntro({ commissionPercent }: { commissionPercent: number }) {
  const { t, locale } = useLocale();
  const p = t.promoters;

  return (
    <>
      <p className="text-xs tracking-[0.3em] text-galaxy-pink uppercase">
        {p.eyebrow}
      </p>
      <h1 className="mt-4 font-[family-name:var(--font-display)] text-4xl tracking-wide">
        {p.title}
      </h1>
      <p className="mt-4 max-w-2xl text-galaxy-muted">
        {p.intro(commissionPercent)}
      </p>

      <div className="mt-10 grid gap-4 border border-white/10 p-6 text-sm text-galaxy-muted sm:grid-cols-3">
        <p>
          <span className="block text-white">{p.stepQr}</span>
          {p.stepQrBody}
        </p>
        <p>
          <span className="block text-white">{p.stepSale}</span>
          {p.stepSaleBody}
        </p>
        <p>
          <span className="block text-white">{p.stepFee}</span>
          {p.stepFeeBody(commissionPercent)}
        </p>
      </div>

      <section className="mt-16 border border-white/10 p-6 sm:p-8">
        <p className="text-xs tracking-[0.3em] text-galaxy-pink uppercase">
          {p.contest}
        </p>
        <h2 className="mt-3 font-[family-name:var(--font-display)] text-2xl tracking-wide sm:text-3xl">
          {p.leagueTitle}
        </h2>
        <ul className="mt-6 space-y-3 text-sm leading-relaxed text-galaxy-muted">
          <li>
            {locale === "pl" ? (
              <>
                Każde{" "}
                <strong className="font-semibold text-white">1&nbsp;zł</strong>{" "}
                wydane przez klienta na wejście z Twojego linku ={" "}
                <strong className="font-semibold text-white">1&nbsp;pkt</strong>.
              </>
            ) : locale === "en" ? (
              <>
                Every{" "}
                <strong className="font-semibold text-white">1&nbsp;PLN</strong>{" "}
                spent by a guest on entry via your link ={" "}
                <strong className="font-semibold text-white">1&nbsp;point</strong>.
              </>
            ) : (
              <>
                Cada{" "}
                <strong className="font-semibold text-white">1&nbsp;PLN</strong>{" "}
                gastado por un cliente en entrada con tu enlace ={" "}
                <strong className="font-semibold text-white">1&nbsp;punto</strong>.
              </>
            )}
          </li>
          <li>
            {locale === "pl" ? (
              <>
                Niektóre oznaczone wydarzenia liczone są{" "}
                <strong className="font-semibold text-white">×2</strong>.
              </>
            ) : locale === "en" ? (
              <>
                Some marked events count{" "}
                <strong className="font-semibold text-white">×2</strong>.
              </>
            ) : (
              <>
                Algunos eventos marcados cuentan{" "}
                <strong className="font-semibold text-white">×2</strong>.
              </>
            )}
          </li>
          <li>
            {locale === "pl" ? (
              <>
                Zwycięzca każdego miesiąca otrzymuje{" "}
                <strong className="font-semibold text-white">250&nbsp;zł</strong>{" "}
                dodatkowo.
              </>
            ) : locale === "en" ? (
              <>
                Each month&apos;s winner gets an extra{" "}
                <strong className="font-semibold text-white">250&nbsp;PLN</strong>.
              </>
            ) : (
              <>
                El ganador de cada mes recibe{" "}
                <strong className="font-semibold text-white">250&nbsp;PLN</strong>{" "}
                extra.
              </>
            )}
          </li>
          <li>
            {locale === "pl" ? (
              <>
                Promotor z najwyższym wynikiem na koniec roku otrzymuje dodatkowe{" "}
                <strong className="font-semibold text-white">1000&nbsp;zł</strong>.
              </>
            ) : locale === "en" ? (
              <>
                The top promoter at year end gets an extra{" "}
                <strong className="font-semibold text-white">1000&nbsp;PLN</strong>.
              </>
            ) : (
              <>
                El promotor con mejor resultado a fin de año recibe{" "}
                <strong className="font-semibold text-white">1000&nbsp;PLN</strong>{" "}
                extra.
              </>
            )}
          </li>
        </ul>
      </section>
    </>
  );
}
