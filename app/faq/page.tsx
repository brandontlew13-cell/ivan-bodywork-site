import type { Metadata } from "next";
import { MessageActions } from "@/components/Actions";
import { JsonLd } from "@/components/JsonLd";
import { PageIntro } from "@/components/PageIntro";
import { QuestionList } from "@/components/QuestionList";
import { SiteShell } from "@/components/SiteShell";
import { labels, pages } from "@/content/site";
import { wrap } from "@/lib/layout";
import { breadcrumbSchema, faqSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";

const page = pages.faq;

export const metadata: Metadata = pageMetadata({
  title: page.metaTitle,
  description: page.metaDescription,
  path: page.path,
});

export default function FaqPage() {
  return (
    <SiteShell path={page.path}>
      {/* Every question in this data is printed on the page, answer and all. */}
      <JsonLd data={faqSchema(page.items)} />
      <JsonLd
        data={breadcrumbSchema([
          { name: labels.home, path: "/" },
          { name: page.name, path: page.path },
        ])}
      />
      <PageIntro title={page.title} />

      <div className={`${wrap} pb-16 lg:pb-24`}>
        <QuestionList items={page.items} className="max-w-3xl" />
        <div className="mt-12 max-w-3xl border-t border-curtain pt-10 lg:mt-14">
          <p>{page.more}</p>
          <MessageActions className="mt-4" />
        </div>
      </div>
    </SiteShell>
  );
}
