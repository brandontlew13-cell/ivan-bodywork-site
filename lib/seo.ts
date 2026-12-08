import type { Metadata } from "next";
import { labels, site } from "@/content/site";

/** Where scripts/build-images.mjs writes the 1200x630 share image. */
export const shareImagePath = "/img/og.jpg";

/**
 * A full address for a path, like "https://example.com/book/".
 * Undefined until site.url is set in content/site.ts.
 */
export function absoluteUrl(path: string): string | undefined {
  return site.url ? new URL(path, site.url).toString() : undefined;
}

type PageMeta = {
  /** 60 characters or fewer. */
  title: string;
  /** 155 characters or fewer. */
  description: string;
  /** The page's path, with slashes at both ends: "/book/". */
  path: string;
};

/**
 * The <head> tags for one page: title, description, canonical link, and the
 * Open Graph and Twitter tags that shape a shared link. The canonical link
 * and share image need the site's address, so they appear once site.url is set.
 */
export function pageMetadata({ title, description, path }: PageMeta): Metadata {
  const url = absoluteUrl(path);
  const image = absoluteUrl(shareImagePath);

  return {
    title,
    description,
    alternates: url ? { canonical: url } : undefined,
    openGraph: {
      type: "website",
      locale: "en_US",
      siteName: site.name,
      title,
      description,
      ...(url ? { url } : {}),
      ...(image
        ? {
            images: [
              { url: image, width: 1200, height: 630, alt: labels.shareImageAlt },
            ],
          }
        : {}),
    },
    twitter: {
      card: image ? "summary_large_image" : "summary",
      title,
      description,
      ...(image ? { images: [image] } : {}),
    },
  };
}
