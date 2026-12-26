import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Polityka prywatności",
  description: "Zasady przetwarzania danych w Galaxy Music Club i Galaxy Lobby.",
  alternates: { canonical: "/polityka-prywatnosci" },
};

export default function PrivacyPage() {
  return (
    <div className="min-h-dvh bg-black px-4 pb-24 pt-28 text-white sm:px-6">
      <article className="mx-auto max-w-3xl space-y-6 text-sm leading-relaxed text-white/85">
        <p className="text-xs tracking-[0.3em] text-lobby-red-soft uppercase">RODO</p>
        <h1 className="font-[family-name:var(--font-display)] text-3xl tracking-wide">
          Polityka prywatności
        </h1>
        <p>
          Administratorem danych jest Galaxy Music Club, Tkacka 9/10, Gdańsk. Kontakt:
          Instagram @galaxymusicclub lub recepcja klubu.
        </p>
        <h2 className="text-lg text-white">Jakie dane zbieramy</h2>
        <p>
          E-mail, dane logowania, profil Lobby (nick, opis, zainteresowania, muzyka,
          telefon, zdjęcie), bilety, rezerwacje, płatności, wiadomości czatu, zgłoszenia
          i zgody marketingowe.
        </p>
        <h2 className="text-lg text-white">Po co</h2>
        <p>
          Dane służą do konta, sprzedaży biletów i lobby, obsługi płatności Stripe,
          bezpieczeństwa, kontaktu i — po zgodzie — newslettera.
        </p>
        <h2 className="text-lg text-white">Jak długo</h2>
        <p>
          Dane konta trzymamy przez czas korzystania z usługi. Po usunięciu konta
          kasujemy profil, a dokumenty księgowe zostają przez okres wymagany prawem.
        </p>
        <h2 className="text-lg text-white">Twoje prawa</h2>
        <p>
          Masz prawo dostępu, sprostowania, usunięcia, ograniczenia, sprzeciwu i
          przenoszenia danych. Konto i profil usuniesz w ustawieniach konta.
        </p>
        <h2 className="text-lg text-white">Zgody</h2>
        <p>
          Newsletter wymaga osobnej zgody. Publikacja wizerunku wymaga odrębnej zgody.
          Weryfikacja wieku przy wejściu odbywa się na podstawie dokumentu.
        </p>
      </article>
    </div>
  );
}
