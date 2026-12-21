/**
 * APP_URL as a clean origin ("https://www.jobfitwise.se"), or null when it is
 * missing or unusable. Forgiving on purpose: the root layout builds every
 * page's metadata from this, so a value typed without "https://", with a
 * trailing slash, quotes or spaces must not take the whole site down.
 */
export function normalizeAppUrl(raw: string | undefined | null): string | null {
  let v = (raw ?? "").trim().replace(/^["']|["']$/g, "").trim();
  if (!v) return null;
  if (!/^[a-z][a-z0-9+.-]*:\/\//i.test(v)) v = `https://${v}`;
  try {
    const u = new URL(v);
    if (u.protocol !== "https:" && u.protocol !== "http:") return null;
    return u.origin;
  } catch {
    return null;
  }
}
