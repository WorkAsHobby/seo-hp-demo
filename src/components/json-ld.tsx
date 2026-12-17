import type { JsonLdNode } from "@/lib/json-ld";

interface JsonLdScriptsProps {
  readonly items: readonly JsonLdNode[];
}

export function JsonLdScripts({ items }: JsonLdScriptsProps) {
  return (
    <>
      {items.map((item, idx) => (
        <script
          key={`${String(item["@type"] ?? "schema")}-${idx}`}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(item) }}
        />
      ))}
    </>
  );
}
