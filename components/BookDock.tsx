import Link from "next/link";
import { labels, pages, site } from "@/content/site";
import { phoneLinks } from "@/lib/contact";

const cell =
  "flex min-h-[3.75rem] items-center justify-center text-[0.9375rem] font-[650]";
const orange = `${cell} bg-light text-room`;

/**
 * The bar pinned to the bottom of the screen on phones, so booking is always
 * one tap away. The second action is Text, which opens a text message and
 * never a call. Without a phone number it falls back to Instagram. Directions
 * would show only if the address were public.
 *
 * On the Book page the orange cell does the booking itself: it opens the
 * calendar on Cal.com, the same as the page's own button. With no calendar
 * link, booking is a text message, so there the orange cell is Text.
 */
export function BookDock({ path }: { path?: string }) {
  const onBookPage = path === site.bookingPath;
  const calendar = site.bookingEmbedUrl;
  const text = phoneLinks
    ? { label: labels.text, href: phoneLinks.text, external: false }
    : null;
  const instagram = {
    label: labels.instagram,
    href: site.instagram.url,
    external: true,
  };
  // On the Book page with no calendar, Text is the booking action.
  const byMessage = onBookPage && !calendar;
  const first = byMessage ? (text ?? instagram) : null;
  const rest = [
    ...(byMessage ? (text ? [instagram] : []) : [text ?? instagram]),
    ...(site.directionsUrl
      ? [{ label: labels.directions, href: site.directionsUrl, external: true }]
      : []),
  ];
  const columns = ["grid-cols-1", "grid-cols-[1.4fr_1fr]", "grid-cols-[1.4fr_1fr_1fr]"][
    rest.length
  ];

  return (
    <nav
      aria-label="Book or get in touch"
      className={`fixed inset-x-0 bottom-0 z-40 grid border-t border-curtain bg-room pb-[env(safe-area-inset-bottom)] md:hidden ${columns}`}
    >
      {first ? (
        <a
          href={first.href}
          {...(first.external
            ? { target: "_blank", rel: "noopener noreferrer" }
            : {})}
          className={orange}
        >
          {first.label}
        </a>
      ) : onBookPage && calendar ? (
        <a href={calendar} rel="noreferrer" className={orange}>
          {pages.book.openCalendar}
        </a>
      ) : (
        <Link href={site.bookingPath} className={orange}>
          {labels.book}
        </Link>
      )}
      {rest.map((action) => (
        <a
          key={action.label}
          href={action.href}
          {...(action.external
            ? { target: "_blank", rel: "noopener noreferrer" }
            : {})}
          className={cell}
        >
          {action.label}
        </a>
      ))}
    </nav>
  );
}
