import type { Metadata } from "next";
import { PageLink } from "@/components/Actions";
import { SiteShell } from "@/components/SiteShell";
import { labels, pages, site } from "@/content/site";
import { wrap } from "@/lib/layout";

const page = pages.notFound;

export const metadata: Metadata = {
  title: page.metaTitle,
  description: page.metaDescription,
};

export default function NotFound() {
  return (
    <SiteShell>
      <div className={`${wrap} py-20 lg:py-32`}>
        <h1 className="display t-page">{page.title}</h1>
        <p className="mt-5 text-xl">{page.text}</p>
        <ul className="mt-7 flex flex-wrap gap-x-8 gap-y-2">
          <li>
            <PageLink href="/">{labels.home}</PageLink>
          </li>
          <li>
            <PageLink href={pages.services.path}>{pages.services.name}</PageLink>
          </li>
          <li>
            <PageLink href={site.bookingPath}>{labels.book}</PageLink>
          </li>
        </ul>
      </div>
    </SiteShell>
  );
}
