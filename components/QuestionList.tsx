/** Questions that open on tap. Plain <details>, so it works with JavaScript off. */
export function QuestionList({
  items,
  className = "",
}: {
  items: readonly { question: string; answer: string }[];
  className?: string;
}) {
  return (
    <div className={`border-b border-curtain ${className}`}>
      {items.map((item) => (
        <details key={item.question} className="question border-t border-curtain">
          <summary>{item.question}</summary>
          <p className="max-w-[36em] pb-6">{item.answer}</p>
        </details>
      ))}
    </div>
  );
}
