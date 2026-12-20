import type { Metadata } from "next";
import { BookLink } from "@/components/Actions";
import { JsonLd } from "@/components/JsonLd";
import { MobileSessions } from "@/components/MobileSessions";
import { PageHeading } from "@/components/PageIntro";
import { Photo } from "@/components/Photo";
import { SessionPrices } from "@/components/SessionPrices";
import { SiteShell } from "@/components/SiteShell";
import { TechniqueList } from "@/components/TechniqueList";
import { labels, pages } from "@/content/site";
import { wrap } from "@/lib/layout";
import { breadcrumbSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";

const page = pages.services;

export const metadata: Metadata = pageMetadata({
  title: page.metaTitle,
  description: page.metaDescription,
  path: page.path,
});

/**
 * The one page with the detail: every technique by name, the prices, and the
 * full terms of a mobile session.
 *
 * On a phone the order is the heading, the techniques, the prices, the photo.
 * From 768px the prices and the photo are the right column and start level
 * with the heading, as the steps do on the gift page, so the first screen
 * holds the techniques and the prices and neither column is left hanging
 * under the other. The two columns are equal up to 1024px and seven to four
 * from there.
 *
 * The photo does not drift: his head touches the top edge of the file, and a
 * drifting photo is scaled up inside its frame, which would cut it.
 */
export default function ServicesPage() {
  return (
    <SiteShell path={page.path}>
      <JsonLd
        data={breadcrumbSchema([
          { name: labels.home, path: "/" },
          { name: page.name, path: page.path },
        ])}
      />
      <div
        className={`${wrap} pt-14 pb-16 md:grid md:grid-cols-2 md:grid-rows-[auto_1fr] md:gap-x-10 lg:grid-cols-12 lg:gap-x-14 lg:pt-24 lg:pb-24`}
      >
        <PageHeading
          title={page.title}
          lead={page.lead}
          className="lg:col-span-7"
        />

        <div className="mt-10 md:col-start-1 md:row-start-2 lg:col-span-7 lg:col-start-1 lg:mt-14">
          <TechniqueList />
        </div>

        <div className="mt-12 grid gap-12 md:col-start-2 md:row-span-2 md:row-start-1 md:mt-0 md:block md:pt-2 lg:col-span-4 lg:col-start-9 lg:pt-3">
          <section aria-labelledby="prices-title">
            <h2 id="prices-title" className="t-label">
              {page.pricesTitle}
            </h2>
            <p className="mt-3 max-w-[30em]">{page.pricesText}</p>
            {/* From 768px the table is as wide as its column, like the photo. */}
            <SessionPrices className="mt-5 md:max-w-none" />
            <BookLink className="mt-8 hidden md:inline-flex" />
          </section>
          <figure className="max-w-xl md:mt-12 md:max-w-none">
            <Photo
              id="stretch"
              sizes="(min-width: 84rem) 23.5rem, (min-width: 64rem) calc(33.4vw - 4.7rem), (min-width: 48rem) calc(50vw - 4.75rem), (min-width: 38rem) 36rem, calc(100vw - 2.5rem)"
              frameClassName="block"
              className="w-full"
            />
          </figure>
        </div>
      </div>

      <MobileSessions />
    </SiteShell>
  );
}
