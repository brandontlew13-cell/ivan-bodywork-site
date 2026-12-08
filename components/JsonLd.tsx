import type { Schema } from "@/lib/schema";

/** Prints one block of structured data. Renders nothing when given null. */
export function JsonLd({ data }: { data: Schema | null }) {
  if (!data) return null;

  return (
    <script
      type="application/ld+json"
      // "<" is escaped so the data can never close the script tag early.
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}
