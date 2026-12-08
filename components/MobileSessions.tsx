import { MessageActions } from "@/components/Actions";
import { home } from "@/content/site";
import { wrap } from "@/lib/layout";

/** The brown band that explains how mobile sessions work. */
export function MobileSessions() {
  return (
    <section id="mobile" aria-labelledby="mobile-title" className="bg-linen">
      <div className={`${wrap} py-20 lg:py-24`}>
        <h2 id="mobile-title" className="display t-title">
          {home.mobile.title}
        </h2>
        <p className="mt-4 max-w-[34em]">{home.mobile.lead}</p>
        <div className="mt-10 grid gap-8 md:grid-cols-3 md:gap-10">
          {home.mobile.terms.map((term) => (
            <div key={term.title} className="border-t border-cream/30 pt-5">
              <h3 className="text-xl leading-tight font-bold">{term.title}</h3>
              <p className="mt-2 text-[1.0625rem]">{term.text}</p>
            </div>
          ))}
        </div>
        <div className="mt-10 max-w-[44em] border-t border-cream/30 pt-5">
          <h3 className="text-xl leading-tight font-bold">
            {home.mobile.bringTitle}
          </h3>
          <p className="mt-2 text-[1.0625rem]">{home.mobile.bring}</p>
        </div>
        <p className="mt-10 font-semibold">{home.mobile.arrange}</p>
        <MessageActions className="mt-4" />
      </div>
    </section>
  );
}
