import { containsKhmer } from "@/utils/font";

const MAX_SLUG_LENGTH = 90;

export type ParsedNewsRoute = {
  id: number;
  isVideo: boolean;
};

export function titleToArticleSlug(title: string): string {
  const slug = title
    .toLowerCase()
    .trim()
    .replace(/['’]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");

  if (slug.length <= MAX_SLUG_LENGTH) return slug;

  const trimmed = slug.slice(0, MAX_SLUG_LENGTH);
  const lastHyphen = trimmed.lastIndexOf("-");
  return (lastHyphen > 40 ? trimmed.slice(0, lastHyphen) : trimmed).replace(
    /-$/g,
    "",
  );
}

export function getArticleRouteParam(
  id: number,
  title?: string | null,
): string {
  if (title && !containsKhmer(title)) {
    const slug = titleToArticleSlug(title);
    if (slug) return `${slug}-${id}`;
  }
  return `article-${id}`;
}

export function getArticleHref(id: number, title?: string | null): string {
  return `/news/${getArticleRouteParam(id, title)}`;
}

export function getVideoHref(id: number): string {
  return `/news/v-${id}`;
}

export function getPublicShareUrl(
  currentHref: string,
  publicSiteBase = process.env.NEXT_PUBLIC_SITE_URL ||
    "https://www.thekhmertoday.news",
): string {
  const current = new URL(currentHref);
  const isLocalHost =
    current.hostname === "localhost" || current.hostname === "127.0.0.1";

  if (!isLocalHost) {
    return current.toString();
  }

  const publicBase = publicSiteBase.replace(/\/$/, "");
  const newsMatch = current.pathname.match(/^\/news\/([^/]+)\/?$/);

  if (newsMatch) {
    const parsed = parseNewsRouteParam(newsMatch[1]);
    if (parsed?.isVideo) return `${publicBase}/news/v-${parsed.id}`;
    // Production can crawl the numeric article URL and build the Facebook preview.
    if (parsed) return `${publicBase}/news/${parsed.id}`;
  }

  return `${publicBase}${current.pathname}${current.search}`;
}

export function parseNewsRouteParam(rawParam: string): ParsedNewsRoute | null {
  const value = decodeURIComponent(rawParam || "")
    .trim()
    .toLowerCase();

  const videoMatch = value.match(/^v-(\d+)$/);
  if (videoMatch) {
    return { id: Number(videoMatch[1]), isVideo: true };
  }

  const articleMatch = value.match(/^article-(\d+)$/);
  if (articleMatch) {
    return { id: Number(articleMatch[1]), isVideo: false };
  }

  const numericMatch = value.match(/^(\d+)$/);
  if (numericMatch) {
    return { id: Number(numericMatch[1]), isVideo: false };
  }

  const slugMatch = value.match(/-(\d+)$/);
  if (slugMatch) {
    return { id: Number(slugMatch[1]), isVideo: false };
  }

  return null;
}
