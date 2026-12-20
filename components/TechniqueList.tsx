import { alsoOffered, techniqueGroups } from "@/content/site";

/**
 * The four kinds of massage he offers, each with its styles in one quiet
 * line, as he asked: no description per technique.
 */
export function TechniqueList() {
  return (
    <div>
      <ul className="grid gap-7">
        {techniqueGroups.map((group) => (
          <li key={group.title}>
            <h2 className="t-label">{group.title}</h2>
            <p className="mt-1.5 max-w-[34em] text-[1.0625rem] leading-snug text-shade">
              {group.styles}
            </p>
          </li>
        ))}
      </ul>
      <p className="mt-7">{alsoOffered}</p>
    </div>
  );
}
