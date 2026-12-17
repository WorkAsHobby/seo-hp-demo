import type { JsonLdObject } from "@/lib/blueprint/json-ld";

export function JsonLdScript({
  data,
}: {
  readonly data: JsonLdObject | readonly JsonLdObject[];
}) {
  const items = Array.isArray(data) ? data : [data];
  return (
    <>
      {items.map((item, index) => (
        <script
          key={index}
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(item).replace(/</g, "\\u003c"),
          }}
        />
      ))}
    </>
  );
}
