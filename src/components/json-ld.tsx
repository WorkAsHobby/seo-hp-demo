import type { JsonLdNode } from "@/lib/json-ld";

interface JsonLdProps {
  readonly items: readonly JsonLdNode[];
}

export function JsonLdScripts({ items }: JsonLdProps) {
  return (
    <>
      {items.map((node, index) => (
        <script
          key={index}
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(node).replace(/</g, "\\u003c"),
          }}
        />
      ))}
    </>
  );
}
