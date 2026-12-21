import { Photo } from "@/components/Photo";
import { home } from "@/content/site";
import { wrap } from "@/lib/layout";

/**
 * The studio, on the home page: the photo of the room, his line about it,
 * and how a visit starts. The photo opens from a slit as the section is
 * scrolled through. The class names studio-reveal, studio-pin, studio-track,
 * studio-photo and studio-text belong to the motion block of app/globals.css
 * and to components/Motion.tsx.
 */
export function Studio() {
  return (
    <section
      id="studio"
      aria-labelledby="studio-title"
      className="studio-reveal"
    >
      <div
        className={`${wrap} studio-pin grid items-center gap-8 pb-16 lg:grid-cols-2 lg:gap-20 lg:py-28`}
      >
        <div className="studio-track">
          <figure className="studio-photo relative -mx-5 md:mx-0">
            <Photo
              id="studio"
              sizes="(min-width: 84rem) 36rem, (min-width: 64rem) 42vw, (min-width: 48rem) calc(100vw - 7rem), 100vw"
              className="aspect-[3/4] w-full object-cover lg:max-h-[46rem]"
            />
          </figure>
        </div>
        <div className="studio-text">
          <h2 id="studio-title" className="display t-title max-w-[13em]">
            {home.studio.title}
          </h2>
          <p className="mt-5 max-w-[30em]">{home.studio.text}</p>
        </div>
      </div>
    </section>
  );
}
