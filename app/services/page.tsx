import type { Metadata } from "next";
import { BookLink } from "@/components/Actions";
import { Closing } from "@/components/Closing";
import { JsonLd } from "@/components/JsonLd";
import { MobileSessions } from "@/components/MobileSessions";
import { PageIntro } from "@/components/PageIntro";
import { SessionPrices } from "@/components/SessionPrices";
import { TechniqueList } from "@/components/TechniqueList";
import { WorkPhotos } from "@/components/WorkPhotos";
import { labels, mainNav, pages } from "@/content/site";
import { wrap } from "@/lib/layout";
import { breadcrumbSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";

const page = pages.services;

export const metadata: Metadata = pageMetadata({
  title: page.metaTitle,
  description: page.metaDescription,
  path: page.path,
});

export default function ServicesPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: labels.home, path: "/" },
          { name: mainNav[0].label, path: page.path },
        ])}
      />
      <PageIntro title={page.title} lead={page.lead} />

      <div
        className={`${wrap} grid gap-14 pb-20 lg:grid-cols-12 lg:gap-14 lg:pb-28`}
      >
        <section aria-labelledby="sessions-title" className="lg:col-span-5">
          <h2 id="sessions-title" className="display t-title">
            {page.sessionsTitle}
          </h2>
          <SessionPrices className="mt-6" />
          <p className="mt-4 text-[0.9375rem] text-shade">{page.sessionsNote}</p>
          <BookLink className="mt-8" />
        </section>
        <section aria-labelledby="techniques-title" className="lg:col-span-7">
          <h2 id="techniques-title" className="display t-title">
            {page.techniquesTitle}
          </h2>
          <TechniqueList className="mt-6" />
        </section>
      </div>

      <WorkPhotos />

      <MobileSessions />

      <Closing />
    </>
  );
}
