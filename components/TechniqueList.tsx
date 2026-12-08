import { alsoOffered, techniqueGroups } from "@/content/site";

/** The kinds of massage he offers, each with its styles in one quiet line. */
export function TechniqueList({ className = "" }: { className?: string }) {
  return (
    <div className={`self-start ${className}`}>
      <ul className="border-b border-curtain">
        {techniqueGroups.map((group) => (
          <li key={group.title} className="border-t border-curtain py-5">
            <h3 className="text-[1.375rem] leading-snug font-bold">
              {group.title}
            </h3>
            <p className="mt-1.5 text-[1.0625rem] leading-snug text-shade">
              {group.styles}
            </p>
          </li>
        ))}
      </ul>
      <p className="mt-5 text-[1.0625rem] leading-snug text-shade">
        {alsoOffered}
      </p>
    </div>
  );
}
