import { wrap } from "@/lib/layout";

type PageHeadingProps = {
  title: string;
  lead?: string;
  /** How wide the lead may run. */
  leadWidth?: string;
  className?: string;
};

/**
 * An inner page's one <h1> and the optional line under it, with nothing
 * around them, for a page that sets its heading beside something else.
 */
export function PageHeading({
  title,
  lead,
  leadWidth = "max-w-[30em]",
  className,
}: PageHeadingProps) {
  return (
    <div className={className}>
      <h1 className="display t-page">{title}</h1>
      {lead ? (
        <p
          className={`mt-5 text-xl leading-snug lg:text-[1.375rem] ${leadWidth}`}
        >
          {lead}
        </p>
      ) : null}
    </div>
  );
}

type PageIntroProps = {
  title: string;
  lead?: string;
  /**
   * Less room above and below, for a page whose main thing sits under it, and
   * a wider line, so the lead stays on one line there from 1024px.
   */
  compact?: boolean;
};

/** The top of an inner page: the heading in the page column, on its own row. */
export function PageIntro({ title, lead, compact = false }: PageIntroProps) {
  const space = compact ? "pt-12 pb-8 lg:pt-10" : "pt-14 pb-10 lg:pt-24 lg:pb-14";

  return (
    <PageHeading
      title={title}
      lead={lead}
      leadWidth={compact ? "max-w-[38em]" : "max-w-[30em]"}
      className={`${wrap} ${space}`}
    />
  );
}
