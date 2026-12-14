/**
 * Article pages always read the API. Sitemap fetches keep a one-hour window.
 */
export const SITEMAP_REVALIDATE_SECONDS = 3600;

export function cachedFetchInit(revalidateSeconds: number): RequestInit {
  if (process.env.NODE_ENV === "development") {
    return { cache: "no-store" };
  }
  return { next: { revalidate: revalidateSeconds } };
}

export function articlePageFetchInit(): RequestInit {
  return { cache: "no-store" };
}

export function ogImageCacheControl(): string {
  return "public, max-age=300, s-maxage=3600, stale-while-revalidate=86400";
}
