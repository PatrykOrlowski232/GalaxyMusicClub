const HIDDEN_EVENT_TITLES = new Set(["hh", "nowy", "test", "asdf"]);

/** Eventy testowe i bez prawdziwej nazwy nie trafiają na publiczną stronę. */
export function isPublicClubEvent(event: { title?: string | null }): boolean {
  const title = event.title?.trim() ?? "";
  if (title.length < 4) return false;
  return !HIDDEN_EVENT_TITLES.has(title.toLowerCase());
}
