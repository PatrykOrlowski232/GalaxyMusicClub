import type { Metadata } from "next";
import { LOBBY_PRODUCT } from "@/lib/lobby-product";

export const metadata: Metadata = {
  title: "Regulamin Galaxy Lobby",
  description: "Zasady Galaxy Lobby: pakiet, płatności, anulowanie i społeczność.",
  alternates: { canonical: "/regulamin-lobby" },
};

export default function LobbyRulesPage() {
  return (
    <div className="min-h-dvh bg-black px-4 pb-24 pt-28 text-white sm:px-6">
      <article className="mx-auto max-w-3xl space-y-6 text-sm leading-relaxed text-white/85">
        <p className="text-xs tracking-[0.3em] text-lobby-red-soft uppercase">Galaxy Lobby</p>
        <h1 className="font-[family-name:var(--font-display)] text-3xl tracking-wide">
          Regulamin Galaxy Lobby
        </h1>
        <h2 className="text-lg text-white">Produkt</h2>
        <p>
          Spotkania: Social, Party, Blind Date, International. Pakiet:{" "}
          {LOBBY_PRODUCT.packageItems.join(", ")}. Cena to udział w koszcie butelki przy
          pełnej grupie.
        </p>
        <h2 className="text-lg text-white">Anulowanie i zwroty</h2>
        <p>
          Rezygnacja do {LOBBY_PRODUCT.cancelRefundHours} godzin przed startem daje pełny
          zwrot. Później miejsce można zwolnić bez zwrotu. Gdy klub anuluje spotkanie,
          opłaty wracają do uczestników.
        </p>
        <h2 className="text-lg text-white">Obowiązki klubu</h2>
        <ul className="list-disc space-y-1 pl-5">
          {LOBBY_PRODUCT.duties.club.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <h2 className="text-lg text-white">Obowiązki organizatora</h2>
        <ul className="list-disc space-y-1 pl-5">
          {LOBBY_PRODUCT.duties.organizer.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <h2 className="text-lg text-white">Społeczność</h2>
        <p>
          Zakaz nękania, mowy nienawiści i podszywania się. Możesz zablokować lub zgłosić
          użytkownika. Klub może ukryć wiadomość i zablokować konto.
        </p>
        <h2 className="text-lg text-white">Wiek i alkohol</h2>
        <p>
          Lobby jest tylko dla osób 18+. Klub sprawdza dokument przy wejściu. Komunikaty
          produktu nie są reklamą alkoholu kierowaną do małoletnich.
        </p>
      </article>
    </div>
  );
}
