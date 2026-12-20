import { PageLink } from "@/components/Actions";

/**
 * Questions with their answers printed under them. Nothing opens or closes,
 * so the page reads top to bottom without a tap and without JavaScript.
 */
export function QuestionList({
  items,
  className = "",
}: {
  items: readonly {
    question: string;
    answer: string;
    link?: { label: string; href: string };
  }[];
  className?: string;
}) {
  return (
    <div className={`grid gap-10 lg:gap-12 ${className}`}>
      {items.map((item) => (
        <section key={item.question}>
          <h2 className="t-label">{item.question}</h2>
          <p className="mt-2.5 max-w-[36em]">{item.answer}</p>
          {item.link ? (
            <PageLink href={item.link.href} className="mt-2">
              {item.link.label}
            </PageLink>
          ) : null}
        </section>
      ))}
    </div>
  );
}
