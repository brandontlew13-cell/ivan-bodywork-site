import type { Metadata } from "next";
import { Closing } from "@/components/Closing";
import { JsonLd } from "@/components/JsonLd";
import { PageIntro } from "@/components/PageIntro";
import { Photo } from "@/components/Photo";
import { Studio } from "@/components/Studio";
import { labels, mainNav, pages } from "@/content/site";
import { wrap } from "@/lib/layout";
import { breadcrumbSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";

const page = pages.about;

export const metadata: Metadata = pageMetadata({
  title: page.metaTitle,
  description: page.metaDescription,
  path: page.path,
});

export default function AboutPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: labels.home, path: "/" },
          { name: mainNav[1].label, path: page.path },
        ])}
      />
      <PageIntro title={page.title} />

      <div
        className={`${wrap} grid items-start gap-10 pb-20 lg:grid-cols-12 lg:gap-16 lg:pb-28`}
      >
        <figure className="lg:col-span-5">
          <Photo
            id="portrait"
            priority
            sizes="(min-width: 64rem) 34vw, 100vw"
            className="w-full max-w-md object-cover"
          />
        </figure>
        <div className="lg:col-span-7">
          {page.paragraphs.map((paragraph) => (
            <p key={paragraph} className="mb-5 max-w-[34em]">
              {paragraph}
            </p>
          ))}
          <p className="mt-10 max-w-[18em] text-[1.625rem] leading-tight font-semibold lg:text-[2rem]">
            {page.statement}
          </p>

          <section aria-labelledby="credentials-title" className="mt-14">
            <h2 id="credentials-title" className="display t-title">
              {page.credentialsTitle}
            </h2>
            <dl className="mt-6 max-w-xl border-b border-curtain">
              {page.credentials.map((item) => (
                <div
                  key={item.label}
                  className="grid gap-1 border-t border-curtain py-3.5 sm:grid-cols-[7rem_1fr] sm:gap-6"
                >
                  <dt className="text-shade">{item.label}</dt>
                  <dd className="font-semibold">{item.value}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-5 max-w-xl text-[0.9375rem] text-shade">
              {page.verify.text}{" "}
              <a
                href={page.verify.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-cream underline underline-offset-4"
              >
                {page.verify.label}
              </a>
            </p>
          </section>
        </div>
      </div>

      <div className="border-t border-curtain">
        <Studio />
      </div>

      <Closing />
    </>
  );
}
