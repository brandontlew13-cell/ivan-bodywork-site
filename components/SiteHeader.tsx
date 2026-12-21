import Link from "next/link";
import { MenuClose } from "@/components/MenuClose";
import { footerNav, labels, mainNav, pages, site } from "@/content/site";
import { phoneLinks } from "@/lib/contact";

// One width from 1024px, so the links beside the button stay where they are
// when its label changes on the Book page.
const bookButton =
  "btn btn-light min-h-11 px-4 text-[0.9375rem] lg:min-w-[9rem]";

/**
 * The bar at the top of every page. From 1024px the links sit inline.
 * Narrower screens get a Menu that opens without JavaScript. In that menu the
 * page you are on is a label and not a link: a link to the open page would
 * go nowhere and leave the menu open. components/MenuClose.tsx closes the
 * menu on a tap or a scroll outside it, on Escape, when the Tab key leaves
 * it, and when one of its links is followed.
 *
 * On the Book page the orange button does the booking itself. From 1024px,
 * where the calendar is on the page, it jumps down to it. Below that it
 * opens the calendar on Cal.com, the same as the page's own button.
 */
export function SiteHeader({ path }: { path?: string }) {
  const onBookPage = path === site.bookingPath;
  const calendar = site.bookingEmbedUrl;
  const current = (href: string) => (href === path ? "page" : undefined);
  const menuLinks = [
    { href: "/", label: labels.home },
    ...mainNav,
    ...footerNav,
  ];

  return (
    <header className="sticky top-0 z-30 bg-room">
      <div className="mx-auto flex h-16 w-full max-w-[84rem] items-center justify-between gap-3 px-5 md:h-[4.5rem] md:gap-4 md:px-14">
        <Link href="/" className="flex flex-col gap-1.5">
          <span className="display text-[1.125rem] leading-none font-bold tracking-[0.04em] min-[400px]:text-[1.25rem] md:text-[1.5rem]">
            {site.name}
          </span>
          <span className="hidden text-[0.8125rem] leading-none font-medium text-shade md:block">
            {site.tagline}
          </span>
        </Link>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex gap-7 text-[0.9375rem] font-medium xl:gap-9">
            {mainNav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={current(item.href)}
                  className="py-2 whitespace-nowrap underline-offset-8 hover:underline aria-[current=page]:underline"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2.5 md:gap-3">
          {!onBookPage ? (
            <Link
              href={site.bookingPath}
              className={`${bookButton} hidden md:inline-flex`}
            >
              {labels.book}
            </Link>
          ) : calendar ? (
            <>
              <a
                href={calendar}
                rel="noreferrer"
                className={`${bookButton} hidden md:inline-flex lg:hidden`}
              >
                {pages.book.openCalendar}
              </a>
              <a
                href="#calendar"
                className={`${bookButton} hidden lg:inline-flex`}
              >
                {pages.book.openCalendar}
              </a>
            </>
          ) : phoneLinks ? (
            // With no calendar, booking is a text message.
            <a
              href={phoneLinks.text}
              className={`${bookButton} hidden md:inline-flex`}
            >
              {labels.text} {site.phone}
            </a>
          ) : null}
          <details className="menu lg:hidden">
            <summary className="btn btn-line min-h-11 px-3.5 text-[0.9375rem]">
              {labels.menu}
            </summary>
            <nav aria-label="Menu" className="menu-panel">
              <ul>
                {menuLinks.map((item) => (
                  <li key={item.href}>
                    {item.href === path ? (
                      <span aria-current="page">{item.label}</span>
                    ) : (
                      <Link href={item.href}>{item.label}</Link>
                    )}
                  </li>
                ))}
                {!onBookPage ? (
                  <li>
                    <Link href={site.bookingPath}>{labels.book}</Link>
                  </li>
                ) : calendar ? (
                  <li>
                    <a href={calendar} rel="noreferrer">
                      {pages.book.openCalendar}
                    </a>
                  </li>
                ) : null}
              </ul>
            </nav>
          </details>
          <MenuClose />
        </div>
      </div>
    </header>
  );
}
