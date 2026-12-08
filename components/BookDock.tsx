import Link from "next/link";
import { labels, site } from "@/content/site";
import { phoneLinks } from "@/lib/contact";

/**
 * The bar pinned to the bottom of the screen on phones, so booking is always
 * one tap away. The second action is Text, which opens a text message and
 * never a call. Without a phone number it falls back to Instagram. Directions
 * would show only if the address were public.
 */
export function BookDock() {
  const actions = [
    phoneLinks
      ? { label: labels.text, href: phoneLinks.text, external: false }
      : { label: labels.instagram, href: site.instagram.url, external: true },
    ...(site.directionsUrl
      ? [{ label: labels.directions, href: site.directionsUrl, external: true }]
      : []),
  ];
  const columns =
    actions.length === 1 ? "grid-cols-[1.4fr_1fr]" : "grid-cols-[1.4fr_1fr_1fr]";

  return (
    <nav
      aria-label="Book or get in touch"
      className={`fixed inset-x-0 bottom-0 z-40 grid border-t border-curtain bg-room pb-[env(safe-area-inset-bottom)] md:hidden ${columns}`}
    >
      <Link
        href={site.bookingPath}
        className="flex min-h-[3.75rem] items-center justify-center bg-light text-[0.9375rem] font-[650] text-room"
      >
        {labels.book}
      </Link>
      {actions.map((action) => (
        <a
          key={action.label}
          href={action.href}
          {...(action.external
            ? { target: "_blank", rel: "noopener noreferrer" }
            : {})}
          className="flex min-h-[3.75rem] items-center justify-center text-[0.9375rem] font-[650]"
        >
          {action.label}
        </a>
      ))}
    </nav>
  );
}
