import type { Metadata } from "next";
import { Closing } from "@/components/Closing";
import { JsonLd } from "@/components/JsonLd";
import { PageIntro } from "@/components/PageIntro";
import { TextSections } from "@/components/TextSections";
import { footerNav, labels, pages } from "@/content/site";
import { wrap } from "@/lib/layout";
import { breadcrumbSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";

const page = pages.policies;

export const metadata: Metadata = pageMetadata({
  title: page.metaTitle,
  description: page.metaDescription,
  path: page.path,
});

export default function PoliciesPage() {
  const sections = page.cancellation
    ? [page.cancellation, ...page.sections]
    : page.sections;

  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: labels.home, path: "/" },
          { name: footerNav[0].label, path: page.path },
        ])}
      />
      <PageIntro title={page.title} lead={page.lead} />

      <div className={`${wrap} pb-20 lg:pb-28`}>
        <TextSections sections={sections} />
      </div>

      <Closing />
    </>
  );
}
