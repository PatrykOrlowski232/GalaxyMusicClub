import type { AppLocale } from "@/data/ui-strings";

export type LaunchNewsItem = {
  id: string;
  category: "promo" | "event" | "general";
  publishedAt: string;
  title: string;
  body: string;
};

const items: Record<AppLocale, LaunchNewsItem[]> = {
  pl: [
    {
      id: "league",
      category: "general",
      publishedAt: "2026-10-01",
      title: "Liga promotorska",
      body:
        "Rusza liga promotorska Galaxy.\n\nKażde 1 zł wydane przez klienta na wejście z Twojego linku = 1 punkt. Niektóre oznaczone wydarzenia liczone są ×2.\n\nZwycięzca każdego miesiąca otrzymuje 250 zł dodatkowo. Promotor z najwyższym wynikiem na koniec roku — dodatkowe 1000 zł.\n\nSzczegóły i Twój QR: zakładka Promotorzy.",
    },
    {
      id: "premiere",
      category: "promo",
      publishedAt: "2026-10-01",
      title: "Premiera strony — oferta do końca października",
      body:
        "Z okazji premiery nowej strony Galaxy: do końca października przy każdym bilecie online dostajesz darmowy shot na starcie.\n\nDodatkowo gwarancja ceny całą noc przy zakupie online. Szczegóły także w Aktualnościach.",
    },
    {
      id: "newsletter-bar",
      category: "promo",
      publishedAt: "2026-10-01",
      title: "Newsletter = −10% na barze",
      body:
        "Osoby zapisane do newslettera — ich bilety online dodatkowo uprawniają do 10% zniżki na barze.\n\nZapisz się w koncie gościa i okazuj status w klubie. Oferta łączy się z darmowym shotem przy bilecie online (premiera strony, do końca października).",
    },
  ],
  en: [
    {
      id: "league",
      category: "general",
      publishedAt: "2026-10-01",
      title: "Promoter league",
      body:
        "Galaxy promoter league is on.\n\nEvery 1 PLN spent by a guest on entry via your link = 1 point. Some marked events count ×2.\n\nEach month's winner gets an extra 250 PLN. Top promoter at year end — an extra 1000 PLN.\n\nDetails and your QR: Promoters page.",
    },
    {
      id: "premiere",
      category: "promo",
      publishedAt: "2026-10-01",
      title: "Site launch — offer until end of October",
      body:
        "For the launch of the new Galaxy website: until the end of October every online ticket includes a free shot at the start.\n\nPlus price lock all night when buying online. More in News.",
    },
    {
      id: "newsletter-bar",
      category: "promo",
      publishedAt: "2026-10-01",
      title: "Newsletter = −10% at the bar",
      body:
        "Newsletter members — their online tickets also unlock 10% off the bar.\n\nSign up in your guest account and show status in the club. Combines with the free shot on online tickets (site launch, until end of October).",
    },
  ],
  es: [
    {
      id: "league",
      category: "general",
      publishedAt: "2026-10-01",
      title: "Liga de promotores",
      body:
        "Arranca la liga de promotores de Galaxy.\n\nCada 1 PLN gastado por un cliente en entrada con tu enlace = 1 punto. Algunos eventos marcados cuentan ×2.\n\nEl ganador de cada mes recibe 250 PLN extra. El mejor promotor a fin de año — 1000 PLN extra.\n\nDetalles y tu QR: página Promotores.",
    },
    {
      id: "premiere",
      category: "promo",
      publishedAt: "2026-10-01",
      title: "Estreno de la web — oferta hasta fin de octubre",
      body:
        "Por el estreno de la nueva web de Galaxy: hasta fin de octubre cada entrada online incluye un shot gratis al inicio.\n\nAdemás, precio fijo toda la noche al comprar online. Más en Noticias.",
    },
    {
      id: "newsletter-bar",
      category: "promo",
      publishedAt: "2026-10-01",
      title: "Newsletter = −10% en la barra",
      body:
        "Los miembros del newsletter — sus entradas online también dan un 10% de descuento en la barra.\n\nRegístrate en tu cuenta e indícalo en el club. Se combina con el shot gratis de la entrada online (estreno web, hasta fin de octubre).",
    },
  ],
};

export function getLaunchNews(locale: AppLocale): LaunchNewsItem[] {
  return items[locale] ?? items.pl;
}
