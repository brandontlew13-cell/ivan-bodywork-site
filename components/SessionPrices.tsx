import { sessions } from "@/content/site";

/**
 * The three session lengths and their prices: the one ruled table on the
 * site. `large` is the home page's size, where the table is the point of its
 * section. `compact` tightens the rows from 1024px, for the Book page, where
 * the table sits beside the terms and above the calendar.
 */
export function SessionPrices({
  className = "",
  large = false,
  compact = false,
}: {
  className?: string;
  large?: boolean;
  compact?: boolean;
}) {
  return (
    <dl
      className={`border-b border-curtain ${large ? "text-xl lg:text-2xl" : "max-w-sm"} ${className}`}
    >
      {sessions.map((session) => (
        <div
          key={session.id}
          className={`flex items-baseline justify-between border-t border-curtain ${large ? "py-4 lg:py-5" : compact ? "py-3.5 lg:py-2.5" : "py-3.5"}`}
        >
          <dt className="font-semibold">{session.label}</dt>
          <dd className="tabular-nums">${session.price}</dd>
        </div>
      ))}
    </dl>
  );
}
