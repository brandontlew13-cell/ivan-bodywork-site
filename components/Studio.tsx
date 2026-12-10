import { BookLink } from "@/components/Actions";
import { Photo } from "@/components/Photo";
import { home } from "@/content/site";
import { wrap } from "@/lib/layout";

type StudioProps = {
  /**
   * True on the home page: the photo opens from a slit as the section is
   * scrolled through. Without it the photo drifts in its frame like the
   * others. Both are in the motion block of app/globals.css.
   */
  reveal?: boolean;
};

/** The studio photo beside where and when. */
export function Studio({ reveal = false }: StudioProps) {
  return (
    <section
      id="studio"
      aria-labelledby="studio-title"
      className={reveal ? "studio-reveal" : undefined}
    >
      <div
        className={`${wrap} studio-pin grid items-center gap-10 py-20 lg:grid-cols-2 lg:gap-20 lg:py-28`}
      >
        <div className="studio-track">
          <figure
            className={`relative -mx-5 md:mx-0 ${reveal ? "studio-photo" : "drift-frame"}`}
          >
            <Photo
              id="studio"
              sizes="(min-width: 64rem) 42vw, 100vw"
              className="aspect-[3/4] w-full object-cover lg:max-h-[46rem]"
            />
            <figcaption className="caption">{home.studio.caption}</figcaption>
          </figure>
        </div>
        <div className="studio-text">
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
      </div>
    </section>
  );
}
