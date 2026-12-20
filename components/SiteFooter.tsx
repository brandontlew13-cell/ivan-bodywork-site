import Link from "next/link";
import { credit, footerNav, labels, mainNav, site } from "@/content/site";
import { phoneLinks } from "@/lib/contact";

const contactLink = "inline-block py-1 text-cream underline underline-offset-4";

/** The foot of every page. The license number is here because Illinois law
    puts it on every advertisement. Where the studio is stands here too, so
    every page says it once. The number is a text link, never a call. */
export function SiteFooter() {
  const links = [
    { href: "/", label: labels.home },
    ...mainNav,
    ...footerNav,
    { href: site.bookingPath, label: labels.book },
  ];

  return (
    <footer className="border-t border-curtain pb-[4.5rem] md:pb-0">
      <div className="mx-auto grid w-full max-w-[84rem] gap-8 px-5 py-12 text-[0.9375rem] md:grid-cols-[1.2fr_1fr] md:px-14">
        <div className="grid content-start gap-2 text-shade">
          <p className="font-semibold text-cream">{site.name}</p>
          <p>{site.tagline}</p>
          <p>Studio in {site.studio.place}</p>
          <p>
            {site.license.state} massage therapist license {site.license.number}
          </p>
          <p>
            <a
              href={site.instagram.url}
              target="_blank"
              rel="noopener noreferrer"
              className={contactLink}
            >
              @{site.instagram.handle} on Instagram
            </a>
          </p>
          {phoneLinks ? (
            <p>
              <a href={phoneLinks.text} className={contactLink}>
                {labels.text} {site.phone}
              </a>
              {". "}
              {labels.textOnly}
              {"."}
            </p>
          ) : null}
          {site.email ? (
            <p>
              <a
                href={`mailto:${site.email}`}
                className={`${contactLink} [overflow-wrap:anywhere]`}
              >
                {site.email}
              </a>
            </p>
          ) : null}
        </div>
        <nav aria-label="Footer">
          <ul className="grid grid-cols-2 gap-x-8">
            {links.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="inline-block py-2.5 underline-offset-4 hover:underline"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        {/* The builder's credit, in capitals. "noopener" without
            "noreferrer", so the builder's site can see that a visit came
            from here. */}
        <p className="text-[0.8125rem] uppercase text-shade md:col-span-2">
          {credit.lead}{" "}
          <a
            href={credit.url}
            target="_blank"
            rel="noopener"
            className="inline-block py-2 underline underline-offset-4"
          >
            {credit.name}
          </a>
        </p>
      </div>
    </footer>
  );
}
