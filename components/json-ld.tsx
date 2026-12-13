type JsonLdData = Record<string, unknown>;

/**
 * Injects a JSON-LD block. `<` is escaped so user or CMS content can never
 * break out of the script tag.
 */
export function JsonLd({ data }: { data: JsonLdData }) {
  const json = JSON.stringify(data).replace(/</g, "\\u003c");

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: json }}
    />
  );
}
