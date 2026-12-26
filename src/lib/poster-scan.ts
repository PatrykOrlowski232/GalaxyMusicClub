const PROMOTER_CODE = /^[A-Z0-9]{12}$/;

export function destinationFromPosterScan(raw: string): string | null {
  const text = raw.trim();
  if (!text) return null;

  try {
    const url = new URL(text, "https://galaxymusicclub.online");
    const path = `${url.pathname}${url.search}`;
    if (url.pathname.startsWith("/p/") || url.pathname.startsWith("/eventy/")) {
      return path;
    }
    const ref = url.searchParams.get("ref");
    if (ref && PROMOTER_CODE.test(ref.toUpperCase())) {
      return `/p/${ref.toUpperCase()}`;
    }
  } catch {
    // Kod bez adresu.
  }

  const code = text.toUpperCase();
  if (PROMOTER_CODE.test(code)) return `/p/${code}`;

  const embedded = code.match(/\/P\/([A-Z0-9]{12})/);
  if (embedded) return `/p/${embedded[1]}`;

  return null;
}
