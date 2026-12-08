import Link from "next/link";
import type { ReactNode } from "react";
import { labels, site } from "@/content/site";
import { phoneLinks } from "@/lib/contact";

/** The orange Book button. The only orange control on the site. */
export function BookLink({ className = "" }: { className?: string }) {
  return (
    <Link href={site.bookingPath} className={`btn btn-light ${className}`}>
      {labels.book}
    </Link>
  );
}

export function InstagramLink({ className = "" }: { className?: string }) {
  return (
    <a
      href={site.instagram.url}
      target="_blank"
      rel="noopener noreferrer"
      className={`btn btn-line ${className}`}
    >
      {labels.instagram}
    </a>
  );
}

/**
 * The text-message button. It shows the number, because a text link does
 * nothing on a computer that can't send texts.
 */
export function TextLink({ className = "" }: { className?: string }) {
  if (!phoneLinks) return null;

  return (
    <a href={phoneLinks.text} className={`btn btn-line ${className}`}>
      {labels.text} {site.phone}
    </a>
  );
}

/** The two ways to reach Ivan, a text and Instagram, with his texts-only rule. */
export function MessageActions({ className = "" }: { className?: string }) {
  return (
    <div className={className}>
      <div className="flex flex-wrap gap-3">
        <TextLink />
        <InstagramLink />
      </div>
      {phoneLinks ? (
        <p className="mt-3 text-[0.9375rem] text-shade">{site.phoneNote}</p>
      ) : null}
    </div>
  );
}

/** A plain underlined link to another page of the site. */
export function PageLink({
  href,
  children,
  className = "",
}: {
  href: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={`inline-block py-1 font-semibold underline underline-offset-4 ${className}`}
    >
      {children}
    </Link>
  );
}
