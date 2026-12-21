import { BookLink, InstagramLink } from "@/components/Actions";
import { Photo } from "@/components/Photo";
import { home } from "@/content/site";
import { wrap } from "@/lib/layout";

/**
 * The end of the home page: "Invite me.", his line, used once on the site.
 * It keeps a sentence with the word massage and a photo of his hands at work
 * beside it. The buttons show from tablets up; on a phone the dock is on
 * screen with the same Book button. The photo's `sizes` allows for the drift,
 * which draws it 1.12 times its box.
 */
export function Closing() {
  return (
    <section aria-labelledby="closing-title" className={wrap}>
      <div className="grid gap-10 border-t border-curtain py-16 md:grid-cols-12 md:items-end lg:gap-14 lg:py-28">
        <div className="light-line md:col-span-8 lg:col-span-7">
          <h2 id="closing-title" className="display t-hero">
            {home.closing.title}
          </h2>
          <p className="mt-5 max-w-[24em] text-lg lg:mt-7 lg:text-xl">
            {home.closing.text}
          </p>
          <div className="mt-8 hidden gap-3 md:flex">
            <BookLink />
            <InstagramLink />
          </div>
        </div>
        <figure className="max-w-md md:col-span-4 md:max-w-none lg:col-start-9">
          <Photo
            id="hands"
            sizes="(min-width: 84rem) 26.125rem, (min-width: 64rem) calc(37.33vw - 5.23rem), (min-width: 48rem) 28vw, (min-width: 30rem) 28rem, 100vw"
            frameClassName="drift-frame block w-full"
            className="aspect-square w-full object-cover"
            focus="50% 100%"
          />
        </figure>
      </div>
    </section>
  );
}
