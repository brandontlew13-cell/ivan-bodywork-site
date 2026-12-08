import type { MetadataRoute } from "next";
import { routes, site } from "@/content/site";

// Written once at build time, as a plain file.
export const dynamic = "force-static";

/**
 * /sitemap.xml: one entry per page in `routes` (content/site.ts).
 * A sitemap needs full addresses, so it stays empty until site.url is set.
 * No dates are listed: a date is only worth giving when it is real.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const base = site.url;
  if (!base) return [];

  return routes.map((path) => ({ url: new URL(path, base).toString() }));
}
