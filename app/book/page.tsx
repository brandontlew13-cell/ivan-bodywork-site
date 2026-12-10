import type { Metadata } from "next";
import { MessageActions, PageLink } from "@/components/Actions";
import { JsonLd } from "@/components/JsonLd";
import { PageIntro } from "@/components/PageIntro";
import { SessionPrices } from "@/components/SessionPrices";
import { TextSections } from "@/components/TextSections";
import { labels, pages, site } from "@/content/site";
import { wrap } from "@/lib/layout";
import { breadcrumbSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";

const page = pages.book;
const policies = pages.policies;

export const metadata: Metadata = pageMetadata({
  title: page.metaTitle,
  description: page.metaDescription,
  path: page.path,
});

export default function BookPage() {
  const embedUrl = site.bookingEmbedUrl;
  const before = policies.cancellation
    ? [policies.cancellation, ...policies.sections]
    : policies.sections;

  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: labels.home, path: "/" },
          { name: labels.book, path: page.path },
        ])}
      />
      <PageIntro
        title={page.title}
        lead={embedUrl ? page.lead : page.byMessage}
      />

      <div className={`${wrap} grid gap-14 pb-20 lg:pb-28`}>
        <div className="grid gap-8">
          {/* Without a calendar, booking is a message, so the ways to send one come first. */}
          {embedUrl ? null : <MessageActions />}
          <SessionPrices />
          <div className="grid gap-1.5 text-[0.9375rem] text-shade">
            <p>
              {site.license.title}, {site.license.state} license{" "}
              {site.license.number}.
            </p>
            <p>
              {site.hours.label}. {site.studio.availability}.
            </p>
            <p>
              {page.paymentLabel}: {site.payment}
            </p>
          </div>
        </div>

        {/* The policies come before the calendar, so nobody picks a time without seeing them. */}
        <section aria-labelledby="before-title">
          <h2 id="before-title" className="display t-title">
            {page.beforeTitle}
          </h2>
          <TextSections sections={before} level={3} className="mt-6" />
          <PageLink href={policies.path} className="mt-6">
            {page.policiesLink}
          </PageLink>
        </section>

        {embedUrl ? (
          <section aria-label={page.calendarTitle}>
            {/*
              Below 1024px the calendar opens on its own page. In a frame that
              narrow it switches to its phone layout, which is taller than the
              frame, and a visitor would be scrolling a box inside the page.
            */}
            <a
              href={embedUrl}
              rel="noreferrer"
              className="btn btn-light lg:hidden"
            >
              {page.openCalendar}
            </a>
            {/* Hidden and lazy, so a phone never loads it. */}
            <iframe
              src={embedUrl}
              title={page.calendarTitle}
              loading="lazy"
              className="hidden h-[52rem] w-full rounded-[2px] border-0 bg-curtain lg:block"
            />
            <p className="mt-4 hidden lg:block">
              <a
                href={embedUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold underline underline-offset-4"
              >
                {page.fallback}
              </a>
            </p>
          </section>
        ) : null}

        {page.after ? (
          <section aria-labelledby="after-title">
            <h2 id="after-title" className="display t-title">
              {page.after.title}
            </h2>
            <ul className="mt-6 grid max-w-[36em] gap-3">
              {page.after.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>
        ) : null}
      </div>
    </>
  );
}
