import { wrap } from "@/lib/layout";

/** The top of an inner page: its one <h1> and an optional line under it. */
export function PageIntro({ title, lead }: { title: string; lead?: string }) {
  return (
    <div className={`${wrap} pt-14 pb-10 lg:pt-24 lg:pb-14`}>
      <h1 className="display t-page">{title}</h1>
      {lead ? (
        <p className="mt-5 max-w-[30em] text-xl leading-snug lg:text-[1.375rem]">
          {lead}
        </p>
      ) : null}
    </div>
  );
}
