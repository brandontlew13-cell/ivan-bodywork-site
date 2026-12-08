/** Titled groups of short statements, used on Policies, Privacy and Book. */
export function TextSections({
  sections,
  level = 2,
  className = "",
}: {
  sections: readonly { title: string; items: readonly string[] }[];
  /** Heading level of each group's title. Use 3 where the groups sit under an h2. */
  level?: 2 | 3;
  className?: string;
}) {
  const Heading = level === 3 ? "h3" : "h2";

  return (
    <div className={`border-b border-curtain ${className}`}>
      {sections.map((section) => (
        <section
          key={section.title}
          className="grid gap-3 border-t border-curtain py-8 lg:grid-cols-12 lg:gap-16 lg:py-10"
        >
          <Heading className="text-xl leading-tight font-bold lg:col-span-4">
            {section.title}
          </Heading>
          <ul className="grid gap-3 lg:col-span-8">
            {section.items.map((item) => (
              <li key={item} className="max-w-[36em]">
                {item}
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
