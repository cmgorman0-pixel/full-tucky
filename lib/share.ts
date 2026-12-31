import type { Metadata } from "next";
import { SITE_NAME } from "@/lib/site";

/**
 * A page's title and description, and the card shown when its link is texted
 * or posted. Without this a page is shared as the home page: Next copies the
 * layout's card, its address included, onto every page that sets none.
 *
 * `image` is a photo under /public; pages without one use the site's picture.
 */
export function pageMeta({
  title,
  fullTitle,
  description,
  path,
  image,
  article,
}: {
  title: string;
  /** The whole page title, used as is instead of "title | Full ’Tucky". */
  fullTitle?: string;
  description: string;
  path: string;
  image?: string;
  /** Set on a story: the day it was published (ISO). */
  article?: string;
}): Metadata {
  const images = [{ url: image ?? "/opengraph-image" }];
  const card = { title: fullTitle ?? `${title} | ${SITE_NAME}`, description, images };
  return {
    title: fullTitle ? { absolute: fullTitle } : title,
    description,
    openGraph: {
      ...card,
      url: path,
      siteName: SITE_NAME,
      locale: "en_US",
      ...(article ? { type: "article", publishedTime: article } : { type: "website" }),
    },
    twitter: { card: "summary_large_image", ...card },
  };
}
