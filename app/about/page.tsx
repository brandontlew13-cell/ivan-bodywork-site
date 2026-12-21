import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { PageIntro } from "@/components/PageIntro";
import { Photo } from "@/components/Photo";
import { SiteShell } from "@/components/SiteShell";
import { labels, pages } from "@/content/site";
import { wrap } from "@/lib/layout";
import { breadcrumbSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";

const page = pages.about;

export const metadata: Metadata = pageMetadata({
  title: page.metaTitle,
  description: page.metaDescription,
  path: page.path,
});

/** His own five paragraphs, then the record a stranger can check. */
export default function AboutPage() {
  const { text, linkText, url } = page.verify;
  const [beforeLink, afterLink] = text.split(linkText);

  return (
    <SiteShell path={page.path}>
      <JsonLd
        data={breadcrumbSchema([
          { name: labels.home, path: "/" },
          { name: page.name, path: page.path },
        ])}
      />
      <PageIntro title={page.title} />

      <div className={`${wrap} pb-16 lg:pb-24`}>
        <div className="grid max-w-[40em] gap-5 lg:text-xl">
          {page.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>

        {/*
          The portrait stays small and sits here, under his paragraphs, not at
          the top of the page, and beside the record at every width. Below
          640px it stands beside the heading with the record under both; from
          640px it stands beside the whole record. content/photos.json says
          why its crop is fixed. It does not drift: his hair reaches the top
          edge of the crop, and a drifting photo is scaled up inside its
          frame, which would cut it.
        */}
        <section
          aria-labelledby="credentials-title"
          className="mt-14 grid grid-cols-[7rem_1fr] gap-5 border-t border-curtain pt-10 sm:grid-cols-[10rem_1fr] sm:gap-x-10 lg:mt-20 lg:grid-cols-12 lg:gap-14 lg:pt-14"
        >
          <figure className="lg:col-span-3">
            <Photo
              id="portrait"
              sizes="(min-width: 84rem) 16.625rem, (min-width: 64rem) calc(25vw - 4.375rem), (min-width: 40rem) 10rem, 7rem"
              frameClassName="block w-full"
              className="w-full object-cover"
            />
          </figure>
          <div className="contents sm:block lg:col-span-8 lg:col-start-5">
            <h2 id="credentials-title" className="t-label self-end sm:self-auto">
              {page.credentialsTitle}
            </h2>
            <dl className="col-span-2 grid max-w-xl gap-4 sm:mt-5">
              {page.credentials.map((item) => (
                <div
                  key={item.label}
                  className="grid gap-1 sm:grid-cols-[7rem_1fr] sm:gap-6"
                >
                  <dt className="text-shade">{item.label}</dt>
                  <dd className="font-semibold">{item.value}</dd>
                </div>
              ))}
            </dl>
            <p className="col-span-2 max-w-xl text-[0.9375rem] text-shade sm:mt-5">
              {beforeLink}
              <a
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-cream underline underline-offset-4"
              >
                {linkText}
              </a>
              {afterLink}
            </p>
          </div>
        </section>
      </div>
    </SiteShell>
  );
}
