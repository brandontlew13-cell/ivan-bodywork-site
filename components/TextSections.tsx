/** A sentence or two. With a `link`, that part of its text becomes a link. */
export type Statement =
  | string
  | { text: string; link: { text: string; href: string } };

function StatementText({ statement }: { statement: Statement }) {
  if (typeof statement === "string") return statement;

  const { text, link } = statement;
  const at = text.indexOf(link.text);
  if (at < 0) return text;

  return (
    <>
      {text.slice(0, at)}
      <a
        href={link.href}
        target="_blank"
        rel="noopener noreferrer"
        className="underline underline-offset-4"
      >
        {link.text}
      </a>
      {text.slice(at + link.text.length)}
    </>
  );
}

/**
 * Titled groups of statements, used on Policies and Privacy. A group with one
 * statement prints it as a paragraph; more than one makes a list.
 */
export function TextSections({
  sections,
}: {
  sections: readonly { title: string; items: readonly Statement[] }[];
}) {
  return (
    <div className="grid gap-12 lg:gap-14">
      {sections.map((section) => (
        <section
          key={section.title}
          className="grid gap-3 lg:grid-cols-12 lg:gap-16"
        >
          <h2 className="t-label lg:col-span-4">{section.title}</h2>
          {section.items.length === 1 ? (
            <p className="max-w-[36em] lg:col-span-8">
              <StatementText statement={section.items[0]} />
            </p>
          ) : (
            <ul className="grid gap-3 lg:col-span-8">
              {section.items.map((item) => (
                <li
                  key={typeof item === "string" ? item : item.text}
                  className="max-w-[36em]"
                >
                  <StatementText statement={item} />
                </li>
              ))}
            </ul>
          )}
        </section>
      ))}
    </div>
  );
}
