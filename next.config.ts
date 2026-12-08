import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static site: `next build` writes plain HTML, CSS and JS to `out/`.
  // Cache Components and Partial Prefetching are off because Next.js does not
  // support them with a static export.
  output: "export",
  // /book -> /book/index.html, so any static host serves it without rewrites.
  trailingSlash: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
