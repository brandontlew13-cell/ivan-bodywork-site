import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/seo";

// Written once at build time, as a plain file.
export const dynamic = "force-static";

/**
 * /robots.txt: every public page is open to every crawler, and the AI search
 * crawlers are named so there is no doubt they are welcome.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/" },
      {
        userAgent: [
          "OAI-SearchBot",
          "GPTBot",
          "PerplexityBot",
          "ClaudeBot",
          "Google-Extended",
        ],
        allow: "/",
      },
    ],
    sitemap: absoluteUrl("/sitemap.xml"),
  };
}
