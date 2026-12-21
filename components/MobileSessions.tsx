import { MessageActions } from "@/components/Actions";
import { pages } from "@/content/site";
import { wrap } from "@/lib/layout";

const mobile = pages.services.mobile;

/**
 * The full terms of a mobile session, on the brown of his table linen. What
 * he brings comes straight after the offer to come to you. The two fee rules
 * are the one matched pair on the site; the rest is sentences. On a phone the
 * pair is stacked and a rule closes it, so the sharing sentence under it reads
 * as being about both fees.
 * The home page and the Questions page link here as /services/#mobile.
 */
export function MobileSessions() {
  return (
    <section id="mobile" aria-labelledby="mobile-title" className="bg-linen">
      <div className={`${wrap} py-16 lg:py-24`}>
        <div className="max-w-[46rem]">
          <h2 id="mobile-title" className="t-label">
            {mobile.title}
          </h2>
          <p className="mt-3">{mobile.lead}</p>
          <p className="mt-4">{mobile.bring}</p>
          <dl className="mt-8 grid gap-6 max-sm:border-b max-sm:border-cream/30 max-sm:pb-6 sm:grid-cols-2 sm:gap-10">
            {mobile.fees.map((fee) => (
              <div key={fee.title} className="border-t border-cream/30 pt-4">
                <dt className="font-bold">{fee.title}</dt>
                <dd className="mt-1.5">{fee.text}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-8">{mobile.share}</p>
          <p className="mt-4">{mobile.arrange}</p>
          <MessageActions className="mt-6" />
        </div>
      </div>
    </section>
  );
}
