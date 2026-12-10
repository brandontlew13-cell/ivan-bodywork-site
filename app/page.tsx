import type { Metadata } from "next";
import { BookLink, InstagramLink, PageLink } from "@/components/Actions";
import { Closing } from "@/components/Closing";
import { JsonLd } from "@/components/JsonLd";
import { MobileSessions } from "@/components/MobileSessions";
import { Photo } from "@/components/Photo";
import { QuestionList } from "@/components/QuestionList";
import { SessionPrices } from "@/components/SessionPrices";
import { Studio } from "@/components/Studio";
import { TechniqueList } from "@/components/TechniqueList";
import { WorkPhotos } from "@/components/WorkPhotos";
import { home, labels, mainNav, pages, site } from "@/content/site";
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
    <>
      <JsonLd data={businessSchema()} />

      {/* Hero */}
      <section
        aria-labelledby="hero-title"
        className="relative grid lg:min-h-[max(46rem,min(100svh-4.5rem,56rem))] lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] lg:items-center"
      >
        <div className="relative z-10 -mt-24 px-5 pb-10 md:-mt-16 md:px-14 lg:mt-0 lg:py-24 lg:pr-10 lg:pl-[max(3.5rem,calc((100vw-84rem)/2+3.5rem))]">
          <div className="light-line light-line-draw">
            <h1 id="hero-title" className="display t-hero">
              <span className="block">{headlineFirst}</span>{" "}
              <span className="block text-gold">{headlineSecond}</span>
            </h1>
            <p className="mt-4 max-w-[30em] text-[1.0625rem] leading-normal lg:mt-7 lg:text-xl">
              {home.hero.lead}
            </p>
            <div className="mt-8 hidden gap-3 md:flex">
              <BookLink />
              <InstagramLink />
            </div>
          </div>
        </div>
        <div className="drift-frame relative order-first lg:order-none lg:self-stretch">
          <Photo
            id="lakefront"
            priority
            sizes="(min-width: 64rem) 44vw, 100vw"
            className="h-[58svh] min-h-[22rem] w-full object-cover object-[50%_38%] md:object-[50%_66%] lg:absolute lg:inset-0 lg:h-full lg:object-[50%_38%]"
          />
          <div aria-hidden="true" className="hero-fade" />
        </div>
      </section>

      {/* Four hard facts */}
      <section aria-label="At a glance" className={wrap}>
        <dl className="grid grid-cols-2 lg:grid-cols-4">
          {home.facts.map((item) => (
            <div
              key={item.fact}
              className="border-t border-curtain py-5 pr-5 lg:py-6"
            >
              <dt className="text-[1.0625rem] leading-tight font-bold lg:text-xl">
                {item.fact}
              </dt>
              <dd className="mt-1.5 text-[0.9375rem] leading-snug text-shade">
                {item.detail}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      {/* What I do */}
      <section
        id="services"
        aria-labelledby="services-title"
        className={`${wrap} py-20 lg:py-28`}
      >
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <h2 id="services-title" className="display t-title">
              {home.services.title}
            </h2>
            <p className="mt-4 max-w-[26em]">{home.services.lead}</p>
            <h3 className="mt-10 text-[0.9375rem] font-semibold text-shade">
              {home.services.pricesLabel}
            </h3>
            <SessionPrices className="mt-3" />
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
              <BookLink />
              <PageLink href={pages.services.path}>
                {labels.allServices}
              </PageLink>
              <PageLink href={pages.gift.path}>{mainNav[3].label}</PageLink>
            </div>
          </div>
          <TechniqueList className="lg:col-span-7" />
        </div>
      </section>

      <WorkPhotos />

      <Studio reveal />

      <MobileSessions />

      {/* Who I am */}
      <section
        id="about"
        aria-labelledby="about-title"
        className={`${wrap} grid items-center gap-10 py-20 lg:grid-cols-12 lg:gap-16 lg:py-28`}
      >
        <figure className="lg:col-span-5">
          <Photo
            id="portrait"
            sizes="(min-width: 64rem) 34vw, 100vw"
            frameClassName="drift-frame block max-w-md"
            className="w-full max-w-md object-cover"
          />
        </figure>
        <div className="lg:col-span-7">
          <h2 id="about-title" className="display t-title">
            {home.about.title}
          </h2>
          {home.about.paragraphs.map((paragraph) => (
            <p key={paragraph} className="mt-5 max-w-[34em]">
              {paragraph}
            </p>
          ))}
          <PageLink href={pages.about.path} className="mt-6">
            {labels.moreAbout}
          </PageLink>
        </div>
      </section>

      {/* Questions */}
      <section
        id="questions"
        aria-labelledby="questions-title"
        className={`${wrap} pb-20 lg:pb-28`}
      >
        <div className="grid gap-8 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <h2 id="questions-title" className="display t-title">
              {home.questions.title}
            </h2>
            <PageLink href={pages.faq.path} className="mt-5">
              {labels.allQuestions}
            </PageLink>
          </div>
          <QuestionList
            items={home.questions.items}
            className="lg:col-span-7"
          />
        </div>
      </section>

      <Closing />
    </>
  );
}
