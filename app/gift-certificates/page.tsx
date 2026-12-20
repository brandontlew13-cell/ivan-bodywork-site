import type { Metadata } from "next";
import { MessageActions } from "@/components/Actions";
import { JsonLd } from "@/components/JsonLd";
import { PageHeading } from "@/components/PageIntro";
import { SiteShell } from "@/components/SiteShell";
import { labels, pages } from "@/content/site";
import { wrap } from "@/lib/layout";
import { breadcrumbSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";

const page = pages.gift;

export const metadata: Metadata = pageMetadata({
  title: page.metaTitle,
  description: page.metaDescription,
  path: page.path,
});

export default function GiftCertificatesPage() {
  return (
    <SiteShell path={page.path}>
      <JsonLd
        data={breadcrumbSchema([
          { name: labels.home, path: "/" },
          { name: page.name, path: page.path },
        ])}
      />

      {/*
        The one green page: the colour of the gift certificate he posts. The
        gold of its lettering is on the step numerals, and nowhere else on
        the site. On a phone the order is the words, the steps, then how to
        buy. From 1024px the steps stand beside the other two.
      */}
      <div className="bg-forest">
        <div
          className={`${wrap} grid gap-10 pt-14 pb-16 lg:grid-cols-12 lg:grid-rows-[auto_1fr] lg:gap-x-14 lg:pt-24 lg:pb-28`}
        >
          <PageHeading
            title={page.title}
            lead={page.lead}
            leadWidth="max-w-[24em]"
            className="lg:col-span-5"
          />

          {/* The steps happen in this order, so they are numbered. */}
          <ol className="grid gap-7 self-start lg:col-span-6 lg:col-start-7 lg:row-span-2 lg:row-start-1 lg:pt-3">
            {page.steps.map((step, index) => (
              <li key={step} className="flex items-baseline gap-5">
                <span
                  aria-hidden="true"
                  className="display w-5 flex-none text-2xl leading-none font-semibold text-gold"
                >
                  {index + 1}
                </span>
                <span className="max-w-[30em]">{step}</span>
              </li>
            ))}
          </ol>

          <div className="lg:col-span-5 lg:col-start-1 lg:row-start-2">
            <p>{page.buy}</p>
            <MessageActions className="mt-4" />
          </div>
        </div>
      </div>
    </SiteShell>
  );
}
