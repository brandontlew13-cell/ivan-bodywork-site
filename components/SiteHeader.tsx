import Link from "next/link";
import { footerNav, labels, mainNav, site } from "@/content/site";

/**
 * The bar at the top of every page. Wide screens show the links inline.
 * Narrower screens get a Menu that opens without JavaScript.
 */
export function SiteHeader() {
  return (
    <header className="sticky top-0 z-30 bg-room/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 w-full max-w-[84rem] items-center justify-between gap-3 px-5 md:h-[4.5rem] md:gap-4 md:px-14">
        <Link href="/" className="flex flex-col gap-1.5">
          <span className="display text-[1.125rem] leading-none font-bold tracking-[0.04em] min-[400px]:text-[1.25rem] md:text-[1.5rem]">
            {site.name}
          </span>
          <span className="hidden text-[0.8125rem] leading-none font-medium text-shade md:block">
            {site.tagline}
          </span>
        </Link>

        <nav aria-label="Main" className="hidden xl:block">
          <ul className="flex gap-8 text-[0.9375rem] font-medium">
            {mainNav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="py-2 whitespace-nowrap underline-offset-8 hover:underline"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2.5 md:gap-3">
          <span className="hidden rounded-[2px] bg-curtain px-3.5 py-2.5 text-[0.84375rem] leading-none font-medium whitespace-nowrap lg:inline-block">
            {site.studio.availability}
          </span>
          <Link
            href={site.bookingPath}
            className="btn btn-light hidden min-h-11 px-4 text-[0.9375rem] md:inline-flex"
          >
            {labels.book}
          </Link>
          <details className="menu xl:hidden">
            <summary className="btn btn-line min-h-11 px-3.5 text-[0.9375rem]">
              {labels.menu}
            </summary>
            <nav aria-label="Menu" className="menu-panel">
              <ul>
                <li>
                  <Link href="/">{labels.home}</Link>
                </li>
                {[...mainNav, ...footerNav].map((item) => (
                  <li key={item.href}>
                    <Link href={item.href}>{item.label}</Link>
                  </li>
                ))}
                <li>
                  <Link href={site.bookingPath}>{labels.book}</Link>
                </li>
              </ul>
            </nav>
          </details>
        </div>
      </div>
    </header>
  );
}
