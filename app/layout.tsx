import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import type { ReactNode } from "react";
import { BookDock } from "@/components/BookDock";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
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
};

export const viewport: Viewport = {
  themeColor: "#030101",
  colorScheme: "dark",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${cinzel.variable} ${archivo.variable}`}>
      <body>
        <a href="#main" className="skip-link">
          {labels.skip}
        </a>
        <SiteHeader />
        <main id="main">{children}</main>
        <SiteFooter />
        <BookDock />
      </body>
    </html>
  );
}
