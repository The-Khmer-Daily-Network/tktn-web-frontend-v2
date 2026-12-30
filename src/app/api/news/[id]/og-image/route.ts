import { getApiBaseUrl, isApiConfigured, readApiJson } from "@/lib/api-url";
import {
  cachedFetchInit,
  ogImageCacheControl,
} from "@/utils/articlePageCache";
import { parseNewsRouteParam } from "@/utils/articleUrl";

const SITE_BASE =
  process.env.NEXT_PUBLIC_SITE_URL || "https://www.thekhmertoday.news";
const DEFAULT_IMAGE = `${SITE_BASE}/assets/TKDN_Logo/TKTN_Logo_Square.png`;

export const revalidate = 3600;

type NewsMeta = {
  cover?: string | null;
};

function toAbsoluteUrl(url?: string | null): string {
  if (!url) return DEFAULT_IMAGE;
  if (url.startsWith("http://") || url.startsWith("https://")) return url;
  if (url.startsWith("/")) return `${SITE_BASE}${url}`;
  return `${SITE_BASE}/${url}`;
}

async function fetchNewsCover(idParam: string): Promise<string> {
  if (!isApiConfigured()) return DEFAULT_IMAGE;

  const parsedRoute = parseNewsRouteParam(idParam);
  if (!parsedRoute) return DEFAULT_IMAGE;
  const isVideoRoute = parsedRoute.isVideo;
  const numericId = parsedRoute.id;

  const apiBase = getApiBaseUrl();
  const endpoint = isVideoRoute ? `/videos/${numericId}` : `/articles/${numericId}`;

  try {
    const response = await fetch(`${apiBase}${endpoint}`, {
      headers: {
        Accept: "application/json",
      },
      ...cachedFetchInit(3600),
    });
    if (!response.ok) return DEFAULT_IMAGE;

    const payload = (await readApiJson(response)) as {
      success?: boolean;
      data?: NewsMeta;
    };
    if (!payload.success || !payload.data) return DEFAULT_IMAGE;

    return toAbsoluteUrl(payload.data.cover);
  } catch {
    return DEFAULT_IMAGE;
  }
}

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  const imageUrl = await fetchNewsCover(id);

  // Redirect to the real image URL — avoids proxying bytes through Vercel (saves origin transfer).
  return new Response(null, {
    status: 302,
    headers: {
      Location: imageUrl,
      "Cache-Control": ogImageCacheControl(),
    },
  });
}
