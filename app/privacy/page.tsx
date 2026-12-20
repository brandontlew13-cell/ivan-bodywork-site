import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { PageIntro } from "@/components/PageIntro";
import { SiteShell } from "@/components/SiteShell";
import { TextSections } from "@/components/TextSections";
import { labels, pages } from "@/content/site";
import { wrap } from "@/lib/layout";
import { breadcrumbSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";

const page = pages.privacy;

export const metadata: Metadata = pageMetadata({
  title: page.metaTitle,
  description: page.metaDescription,
  path: page.path,
});

export default function PrivacyPage() {
  return (
    <SiteShell path={page.path}>
      <JsonLd
        data={breadcrumbSchema([
          { name: labels.home, path: "/" },
          { name: page.name, path: page.path },
        ])}
      />
      <PageIntro title={page.title} lead={page.lead} />

      <div className={`${wrap} pb-16 lg:pb-24`}>
        <TextSections sections={page.sections} />
      </div>
    </SiteShell>
  );
}
