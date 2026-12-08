import { sessions } from "@/content/site";

/**
 * The three session lengths and their prices.
 * `lines` is the hairline colour: pass a lighter one on a coloured band.
 */
export function SessionPrices({
  className = "",
  lines = "border-curtain",
}: {
  className?: string;
  lines?: string;
}) {
  return (
    <dl className={`max-w-sm border-b ${lines} ${className}`}>
      {sessions.map((session) => (
        <div
          key={session.id}
          className={`flex items-baseline justify-between border-t py-3.5 ${lines}`}
        >
          <dt className="font-semibold">{session.label}</dt>
          <dd className="tabular-nums">${session.price}</dd>
        </div>
      ))}
    </dl>
  );
}
