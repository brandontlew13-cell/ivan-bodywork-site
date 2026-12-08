import { BookLink } from "@/components/Actions";
import { Photo } from "@/components/Photo";
import { home } from "@/content/site";
import { wrap } from "@/lib/layout";

/** The studio photo beside where and when. */
export function Studio() {
  return (
    <section
      id="studio"
      aria-labelledby="studio-title"
      className={`${wrap} grid items-center gap-10 py-20 lg:grid-cols-2 lg:gap-20 lg:py-28`}
    >
      <figure className="relative -mx-5 md:mx-0">
        <Photo
          id="studio"
          sizes="(min-width: 64rem) 42vw, 100vw"
          className="aspect-[3/4] w-full object-cover lg:max-h-[46rem]"
        />
        <figcaption className="caption">{home.studio.caption}</figcaption>
      </figure>
      <div>
        <h2 id="studio-title" className="display t-title">
          {home.studio.title}
        </h2>
        <p className="mt-4 max-w-[22em] text-[1.375rem] leading-snug lg:text-2xl">
          {home.studio.lead}
        </p>
        <dl className="mt-10 max-w-md border-b border-curtain">
          {home.studio.details.map((detail) => (
            <div
              key={detail.label}
              className="flex items-baseline justify-between gap-6 border-t border-curtain py-3.5"
            >
              <dt className="text-shade">{detail.label}</dt>
              <dd className="text-right font-semibold">{detail.value}</dd>
            </div>
          ))}
        </dl>
        <BookLink className="mt-8" />
      </div>
    </section>
  );
}
