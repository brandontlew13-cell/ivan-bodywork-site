import type { Metadata } from "next";
import { PageLink } from "@/components/Actions";
import { Closing } from "@/components/Closing";
import { JsonLd } from "@/components/JsonLd";
import { PageIntro } from "@/components/PageIntro";
import { QuestionList } from "@/components/QuestionList";
import { home, labels, mainNav, pages } from "@/content/site";
import { wrap } from "@/lib/layout";
import { breadcrumbSchema, faqSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";

const page = pages.faq;
const questions = [...home.questions.items, ...page.more];

export const metadata: Metadata = pageMetadata({
  title: page.metaTitle,
  description: page.metaDescription,
  path: page.path,
});

export default function FaqPage() {
  return (
    <>
      <JsonLd data={faqSchema(questions)} />
      <JsonLd
        data={breadcrumbSchema([
          { name: labels.home, path: "/" },
          { name: mainNav[2].label, path: page.path },
        ])}
      />
      <PageIntro title={page.title} />

      <div className={`${wrap} pb-20 lg:pb-28`}>
        <QuestionList items={questions} className="max-w-4xl" />
        <PageLink href={pages.policies.path} className="mt-8">
          {pages.book.policiesLink}
        </PageLink>
      </div>

      <Closing />
    </>
  );
}
