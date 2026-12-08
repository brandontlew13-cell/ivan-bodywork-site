import { BookLink, InstagramLink } from "@/components/Actions";
import { home } from "@/content/site";
import { wrap } from "@/lib/layout";

/** The sign-off at the bottom of a page: "Invite me." and the ways to book. */
export function Closing() {
  return (
    <section
      aria-labelledby="closing-title"
      className={`${wrap} border-t border-curtain py-24 lg:py-36`}
    >
      <div className="light-line">
        <h2 id="closing-title" className="display t-closing">
          {home.closing.title}
        </h2>
        <div className="mt-9 flex flex-wrap gap-3">
          <BookLink />
          <InstagramLink />
        </div>
        <p className="mt-6 text-shade">{home.closing.lead}</p>
      </div>
    </section>
  );
}
