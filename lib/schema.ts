import { sessions, site } from "@/content/site";
import { absoluteUrl, shareImagePath } from "@/lib/seo";

/**
 * Structured data (schema.org JSON-LD) that tells search engines what the
 * business is. Every field here is backed by something on the site.
 * Two things are left out on purpose: the street address, which Ivan doesn't
 * publish, and the phone number, because a number here invites calls and he
 * takes texts only.
 */
export type Schema = Record<string, unknown>;

const context = "https://schema.org";

/**
 * The business. schema.org has no massage-specific type, so this uses
 * HealthAndBeautyBusiness, the closest kind of LocalBusiness.
 */
export function businessSchema(): Schema {
  const prices = sessions.map((session) => session.price);

  return {
    "@context": context,
    "@type": "HealthAndBeautyBusiness",
    name: site.name,
    description: site.description,
    ...(site.url
      ? { url: absoluteUrl("/"), image: absoluteUrl(shareImagePath) }
      : {}),
    ...(site.email ? { email: site.email } : {}),
    address: {
      "@type": "PostalAddress",
      addressLocality: site.studio.city,
      addressRegion: "IL",
      addressCountry: "US",
    },
    areaServed: { "@type": "City", name: site.studio.city },
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday",
      ],
      opens: site.hours.opens,
      closes: site.hours.closes,
    },
    priceRange: `$${Math.min(...prices)}-$${Math.max(...prices)}`,
    sameAs: [site.instagram.url],
    makesOffer: sessions.map((session) => ({
      "@type": "Offer",
      price: session.price,
      priceCurrency: "USD",
      itemOffered: {
        "@type": "Service",
        name: `Massage session, ${session.label}`,
      },
    })),
  };
}

/** Questions and answers. Use it only on a page that shows them. */
export function faqSchema(
  items: readonly { question: string; answer: string }[],
): Schema {
  return {
    "@context": context,
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };
}

/**
 * The trail from the homepage to an inner page. It needs full addresses, so
 * it returns null until site.url is set.
 */
export function breadcrumbSchema(
  trail: readonly { name: string; path: string }[],
): Schema | null {
  if (!site.url) return null;

  return {
    "@context": context,
    "@type": "BreadcrumbList",
    itemListElement: trail.map((step, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: step.name,
      item: absoluteUrl(step.path),
    })),
  };
}
