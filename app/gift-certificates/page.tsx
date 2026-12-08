import type { Metadata } from "next";
import { MessageActions } from "@/components/Actions";
import { Closing } from "@/components/Closing";
import { JsonLd } from "@/components/JsonLd";
import { SessionPrices } from "@/components/SessionPrices";
import { labels, mainNav, pages } from "@/content/site";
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
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: labels.home, path: "/" },
          { name: mainNav[3].label, path: page.path },
        ])}
      />

      {/* The one green page: the colour of the gift certificate he posts. */}
      <div className="bg-forest">
        <div className={`${wrap} pt-14 pb-20 lg:pt-24 lg:pb-28`}>
          <h1 className="display t-page">{page.title}</h1>
          <p className="mt-5 max-w-[30em] text-xl leading-snug lg:text-[1.375rem]">
            {page.lead}
          </p>

          <div className="mt-14 grid gap-14 lg:grid-cols-12 lg:gap-16">
            <section aria-labelledby="steps-title" className="lg:col-span-7">
              <h2 id="steps-title" className="display t-title">
                {page.stepsTitle}
              </h2>
              {/* The steps happen in this order, so they are numbered. */}
              <ol className="mt-6 border-b border-cream/25">
                {page.steps.map((step, index) => (
                  <li
                    key={step}
                    className="flex items-baseline gap-5 border-t border-cream/25 py-5"
                  >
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
            </section>

            <section aria-labelledby="lengths-title" className="lg:col-span-5">
              <h2 id="lengths-title" className="display t-title">
                {page.lengthsTitle}
              </h2>
              <SessionPrices className="mt-6" lines="border-cream/25" />
              <p className="mt-8 font-semibold">{page.buy}</p>
              <MessageActions className="mt-4" />
            </section>
          </div>
        </div>
      </div>

      <Closing />
    </>
  );
}
