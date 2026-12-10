import { Photo } from "@/components/Photo";
import { home } from "@/content/site";

/** Three photos of Ivan at work, edge to edge. */
export function WorkPhotos() {
  return (
    <section aria-label="At work" className="grid grid-cols-2 gap-1 lg:grid-cols-3">
      {home.work.map((item, index) => {
        const last = index === home.work.length - 1;
        return (
          <figure
            key={item.photo}
            className={`drift-frame relative ${last ? "col-span-2 lg:col-span-1" : ""}`}
          >
            <Photo
              id={item.photo}
              sizes={
                last
                  ? "(min-width: 64rem) 33vw, 100vw"
                  : "(min-width: 64rem) 33vw, 50vw"
              }
              focus={item.focus}
              className={`w-full object-cover ${last ? "aspect-[3/2] lg:aspect-[4/5]" : "aspect-[4/5]"}`}
            />
            <figcaption className="caption">{item.caption}</figcaption>
          </figure>
        );
      })}
    </section>
  );
}
