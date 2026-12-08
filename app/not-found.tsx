import type { Metadata } from "next";
import { BookLink, PageLink } from "@/components/Actions";
import { labels, pages } from "@/content/site";
import { wrap } from "@/lib/layout";

const page = pages.notFound;

export const metadata: Metadata = { title: page.metaTitle };

export default function NotFound() {
  return (
    <div className={`${wrap} py-24 lg:py-36`}>
      <h1 className="display t-page">{page.title}</h1>
      <p className="mt-5 text-xl">{page.text}</p>
      <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3">
        <BookLink />
        <PageLink href="/">{labels.home}</PageLink>
      </div>
    </div>
  );
}
