"use client";

import { getLaunchNews } from "@/data/launch-news";
import { useLocale } from "@/hooks/useLocale";

type DbPost = {
  id: number;
  title: string;
  body: string;
  category: string;
  publishedAt: string;
};

function categoryLabel(
  category: string,
  locale: "pl" | "en" | "es",
): string {
  if (locale === "en") {
    if (category === "event") return "Event";
    if (category === "promo") return "Promo";
    return "News";
  }
  if (locale === "es") {
    if (category === "event") return "Evento";
    if (category === "promo") return "Promo";
    return "Noticia";
  }
  if (category === "event") return "Wydarzenie";
  if (category === "promo") return "Promocja";
  return "Aktualność";
}

function formatWhen(iso: string, locale: "pl" | "en" | "es") {
  const d = new Date(iso.length <= 10 ? `${iso}T12:00:00` : iso);
  if (Number.isNaN(d.getTime())) return "";
  const tag = locale === "en" ? "en-GB" : locale === "es" ? "es-ES" : "pl-PL";
  return new Intl.DateTimeFormat(tag, {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(d);
}

export function NewsFeed({
  posts,
  error,
}: {
  posts: DbPost[];
  error: string | null;
}) {
  const { locale } = useLocale();
  const usingFallback = posts.length === 0;
  const items = usingFallback
    ? getLaunchNews(locale).map((p) => ({
        key: p.id,
        title: p.title,
        body: p.body,
        category: p.category,
        publishedAt: p.publishedAt,
      }))
    : posts.map((p) => ({
        key: String(p.id),
        title: p.title,
        body: p.body,
        category: p.category,
        publishedAt: p.publishedAt,
      }));

  return (
    <div className="mt-12 space-y-10">
      {usingFallback && error ? (
        <p className="text-xs text-galaxy-muted">
          {locale === "en"
            ? "Showing launch updates (database unavailable)."
            : locale === "es"
              ? "Mostrando novedades de estreno (base de datos no disponible)."
              : "Pokazujemy aktualności startowe (baza niedostępna)."}
        </p>
      ) : null}

      {items.map((post) => (
        <article
          key={post.key}
          className="border-t border-white/10 pt-8 first:border-t-0 first:pt-0"
        >
          <p className="text-xs tracking-[0.25em] text-galaxy-pink uppercase">
            {categoryLabel(post.category, locale)} ·{" "}
            {formatWhen(post.publishedAt, locale)}
          </p>
          <h2 className="mt-3 font-[family-name:var(--font-display)] text-2xl tracking-wide">
            {post.title}
          </h2>
          <p className="mt-4 whitespace-pre-wrap text-sm leading-relaxed text-galaxy-muted">
            {post.body}
          </p>
        </article>
      ))}
    </div>
  );
}
