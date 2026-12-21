import type { Metadata } from "next";
import { BookLink, PageLink } from "@/components/Actions";
import { Closing } from "@/components/Closing";
import { JsonLd } from "@/components/JsonLd";
import { Photo } from "@/components/Photo";
import { SessionPrices } from "@/components/SessionPrices";
import { SiteShell } from "@/components/SiteShell";
import { Studio } from "@/components/Studio";
import { home, pages, site } from "@/content/site";
import { wrap } from "@/lib/layout";
import { businessSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: site.title,
  description: site.description,
  path: "/",
});

export default function HomePage() {
  const [headlineFirst, headlineSecond] = home.hero.headline;

  return (
    <SiteShell path="/">
      <JsonLd data={businessSchema()} />

      {/*
        Hero. On a phone it is one screen: the photo, then the headline under
        it, then who he is and where. The photo takes whatever height the
        words leave. From 1024px the words sit beside the photo.

        Below 1024px the photo keeps its lower part, where he and the client
        are. On a screen wider than it is tall (a phone on its side) the
        frame is a low band, and the lower part would cut his head off. There
        the band is a little taller and sits on his head, his hands and the
        client's shoulders.

        From 1024px a tall screen draws the photo wider than its frame, so
        the focus sits right of centre to keep her head and his hands in it,
        drift included.
      */}
      <section
        aria-labelledby="hero-title"
        className="relative grid min-h-[calc(100svh-7.8125rem)] grid-rows-[minmax(15rem,1fr)_auto] max-lg:landscape:grid-rows-[minmax(18rem,1fr)_auto] md:min-h-[calc(100svh-4.5rem)] lg:min-h-[max(46rem,min(100svh-4.5rem,56rem))] lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] lg:grid-rows-none lg:items-center"
      >
        <div className="relative z-10 px-5 pt-3 pb-8 md:px-14 md:pb-12 lg:py-24 lg:pr-10 lg:pl-[max(3.5rem,calc((100vw-84rem)/2+3.5rem))]">
          <div className="light-line light-line-draw">
            <h1 id="hero-title" className="display t-hero">
              <span className="block">{headlineFirst}</span>{" "}
              <span className="block">{headlineSecond}</span>
            </h1>
            <p className="mt-4 max-w-[30em] lg:mt-7 lg:text-xl">
              {home.hero.intro}
            </p>
            <p className="mt-3 max-w-[30em] lg:mt-4 lg:text-xl">
              {home.hero.where}
            </p>
          </div>
        </div>
        <div className="drift-frame relative order-first lg:order-none lg:self-stretch">
          <Photo
            id="lakefront"
            priority
            sizes="(min-width: 64rem) 44vw, 100vw"
            className="absolute inset-0 h-full w-full object-cover object-[50%_80%] max-lg:landscape:object-[50%_64%] lg:object-[70%_38%]"
          />
          <div aria-hidden="true" className="hero-fade" />
        </div>
      </section>

      {/* Sessions: the four kinds in a sentence, and the price table. */}
      <section
        id="sessions"
        aria-labelledby="sessions-title"
        className={`${wrap} grid gap-8 py-14 lg:grid-cols-12 lg:gap-14 lg:py-24`}
      >
        <div className="lg:col-span-5">
          <h2 id="sessions-title" className="t-label">
            {home.sessions.title}
          </h2>
          <p className="mt-3 max-w-[26em]">{home.sessions.text}</p>
          <PageLink href={pages.services.path} className="mt-3">
            {home.sessions.more}
          </PageLink>
        </div>
        <div className="lg:col-span-6 lg:col-start-7">
          <SessionPrices large />
          <BookLink className="mt-8 hidden md:inline-flex" />
        </div>
      </section>

      <Studio />

      {/*
        Mobile sessions: the short version. The fees are on /services/.
        The rule above this block and the two after it sits on an inner
        element, so it is as wide as the text and no wider.
      */}
      <section id="mobile" aria-labelledby="mobile-title" className={wrap}>
        <div className="grid gap-3 border-t border-curtain py-14 lg:grid-cols-12 lg:gap-14 lg:py-20">
          <h2 id="mobile-title" className="t-label lg:col-span-4">
            {home.mobile.title}
          </h2>
          <div className="lg:col-span-7 lg:col-start-6">
            <p className="max-w-[32em]">{home.mobile.text}</p>
            <p className="mt-3 max-w-[32em]">{home.mobile.arrange}</p>
            <PageLink href={`${pages.services.path}#mobile`} className="mt-3">
              {home.mobile.more}
            </PageLink>
          </div>
        </div>
      </section>

      {/*
        About him: a photo of him at work beside one of his own paragraphs.
        The frame is two to three so that it holds his head, his forearm and
        his hand on the client's back at once. The focus leaves room above his
        head for the drift, which hides up to 11.5% of the frame's top. Its
        `sizes` allows for the drift too, which draws the photo 1.12 times its
        box.
      */}
      <section id="about" aria-label={pages.about.title} className={wrap}>
        <div className="grid gap-7 border-t border-curtain py-14 md:grid-cols-12 md:items-center md:gap-10 lg:gap-14 lg:py-20">
          <figure className="max-w-md md:col-span-5 md:max-w-none lg:col-span-4">
            <Photo
              id="forearm"
              sizes="(min-width: 84rem) 26.125rem, (min-width: 64rem) calc(37.33vw - 5.23rem), (min-width: 48rem) 36vw, (min-width: 30rem) 28rem, 100vw"
              frameClassName="drift-frame block w-full"
              className="aspect-[2/3] w-full object-cover"
              focus="50% 16%"
            />
          </figure>
          <div className="md:col-span-7 lg:col-start-6">
            <p className="max-w-[32em] lg:text-xl">{home.about.paragraph}</p>
            <PageLink href={pages.about.path} className="mt-4">
              {home.about.more}
            </PageLink>
          </div>
        </div>
      </section>

      <Closing />
    </SiteShell>
  );
}
