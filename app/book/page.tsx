import type { Metadata } from "next";
import { MessageActions, PageLink } from "@/components/Actions";
import { JsonLd } from "@/components/JsonLd";
import { PageIntro } from "@/components/PageIntro";
import { SessionPrices } from "@/components/SessionPrices";
import { SiteShell } from "@/components/SiteShell";
import { labels, pages, site } from "@/content/site";
import { wrap } from "@/lib/layout";
import { breadcrumbSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";

const page = pages.book;

export const metadata: Metadata = pageMetadata({
  title: page.metaTitle,
  description: page.metaDescription,
  path: page.path,
});

/**
 * The page that takes the booking. The terms that can cost a client money and
 * the prices come first and are short, with a link to the full policies, then
 * how arriving works, then the way to a time.
 *
 * On a phone that way is a button that leaves for Cal.com, so the arrival
 * paragraph sits above it. From 1024px the calendar is in the page, so it
 * moves up under the terms and the arrival paragraph follows it. One grid
 * does both: the order classes only apply from 1024px.
 */
export default function BookPage() {
  const embedUrl = site.bookingEmbedUrl;

  return (
    <SiteShell path={page.path}>
      <JsonLd
        data={breadcrumbSchema([
          { name: labels.home, path: "/" },
          { name: page.name, path: page.path },
        ])}
      />
      <PageIntro
        compact
        title={page.title}
        lead={embedUrl ? page.lead : page.byMessage}
      />

      <div className={`${wrap} pb-16 lg:pb-24`}>
        {/* Without a calendar, booking is a message, so the ways to send one come first. */}
        {embedUrl ? null : <MessageActions className="mb-10" />}

        <div className="grid gap-8 lg:grid-cols-12 lg:gap-x-14">
          {/* The terms come before the calendar, so nobody picks a time without passing them. */}
          <section aria-labelledby="before-title" className="lg:col-span-7">
            <h2 id="before-title" className="t-label">
              {page.beforeTitle}
            </h2>
            <p className="mt-2.5 max-w-[36em]">{page.before}</p>
            <PageLink href={pages.policies.path} className="mt-2">
              {page.policiesLink}
            </PageLink>
          </section>

          <div className="lg:col-span-4 lg:col-start-9">
            <SessionPrices compact />
            <p className="mt-4 max-w-sm">{page.pricesNote}</p>
          </div>

          {page.arrive ? (
            <section
              aria-labelledby="arrive-title"
              className="lg:order-2 lg:col-span-6"
            >
              <h2 id="arrive-title" className="t-label">
                {page.arrive.title}
              </h2>
              <p className="mt-2.5 max-w-[36em]">{page.arrive.text}</p>
            </section>
          ) : null}

          {/*
            The license sentence. Below 1024px it is read before the button
            that leaves for Cal.com, as the arrival paragraph is. From 1024px
            it closes the page.
          */}
          <p className="text-shade lg:order-4 lg:col-span-12">{page.license}</p>

          {/*
            Below 1024px the calendar opens on its own page. In a frame that
            narrow it switches to its phone layout, which is taller than the
            frame, and a visitor would be scrolling a box inside the page.
          */}
          {embedUrl ? (
            <a
              href={embedUrl}
              rel="noreferrer"
              className="btn btn-light justify-self-start lg:hidden"
            >
              {page.openCalendar}
            </a>
          ) : null}

          {/*
            Hidden below 1024px. A current browser does not fetch a lazy frame
            that is not shown, so a phone normally never loads it. With
            JavaScript off, or in a browser without lazy frames, it is fetched
            at any width, which is why the Privacy page says the Book page can
            connect to Cal.com.
          */}
          {embedUrl ? (
            <section
              id="calendar"
              aria-label={page.calendarTitle}
              className="hidden lg:order-1 lg:col-span-12 lg:block"
            >
              <iframe
                src={embedUrl}
                title={page.calendarTitle}
                loading="lazy"
                className="h-[52rem] w-full rounded-[2px] border-0 bg-curtain"
              />
              <p className="mt-4">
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

          {embedUrl ? (
            <div className="lg:order-3 lg:col-span-5 lg:col-start-8">
              <p className="max-w-[36em]">{page.elsewhere}</p>
              <MessageActions className="mt-5" />
            </div>
          ) : null}
        </div>
      </div>
    </SiteShell>
  );
}
