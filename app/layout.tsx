import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import type { ReactNode } from "react";
import { Motion } from "@/components/Motion";
import { labels, site } from "@/content/site";
import "./globals.css";

// Both fonts are served from this site. Their licenses sit beside the files
// in app/fonts.
const cinzel = localFont({
  src: "./fonts/cinzel-latin-wght-normal.woff2",
  weight: "400 900",
  display: "swap",
  variable: "--font-cinzel",
});

const archivo = localFont({
  src: "./fonts/archivo-latin-wght-normal.woff2",
  weight: "100 900",
  display: "swap",
  variable: "--font-archivo",
});

// Fallback tags. Each page sets its own through pageMetadata() in lib/seo.ts.
export const metadata: Metadata = {
  title: site.title,
  description: site.description,
  // He takes texts only. Without this an iPhone turns any number it finds in
  // the text of a page into a link that calls it.
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: "#030101",
  colorScheme: "dark",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    // data-scroll-behavior tells Next to drop the stylesheet's smooth
    // scrolling while it changes pages. Without it a page opened from
    // part-way down another one slides up from there, playing the studio
    // photo backwards on the way, and stops a header's height short of the top.
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${cinzel.variable} ${archivo.variable}`}
    >
      <body>
        <a href="#main" className="skip-link">
          {labels.skip}
        </a>
        {/* The header, the footer and the phone dock come with each page,
            from components/SiteShell.tsx. */}
        {children}
        <Motion />
      </body>
    </html>
  );
}
