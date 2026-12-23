import { DraftMark } from "@/components/draft-mark";
import { SHOW_DRAFT_MARKS } from "@/lib/draft-marks";
import { getSiteSpec } from "@/lib/site-spec";

export function DeliveredSection() {
  const delivered = getSiteSpec().reasons.delivered;
  if (!delivered) return null;
  const placeholders = delivered.plan_example_placeholders ?? [];

  return (
    <div>
      {delivered.eyebrow ? (
        <p className="text-xs font-bold tracking-wide text-[var(--color-contrast-cta)]">
          {delivered.eyebrow}
        </p>
      ) : null}
      <h2 className="mt-1.5 text-xl font-bold tracking-tight text-[var(--color-primary)] md:text-2xl">
        {delivered.heading}
        {delivered.draft ? <DraftMark /> : null}
      </h2>
      <p className="mt-2 text-sm leading-[1.85] text-[var(--color-text-muted)]">{delivered.lead}</p>

      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {delivered.items.map((item) => (
          <article
            key={item.title}
            className="rounded-2xl border border-[var(--color-border-subtle)] bg-white p-6"
          >
            <h3 className="text-base font-bold leading-snug text-[var(--color-primary)]">
              {item.title}
              {item.draft ? <DraftMark /> : null}
            </h3>
            <p className="mt-2.5 text-sm leading-[1.85] text-[var(--color-text-muted)]">{item.body}</p>
            {item.example ? (
              <p className="mt-3 border-t border-[var(--color-border-subtle)] pt-3 text-xs text-[var(--color-text-muted)]">
                {item.example}
                {item.example_draft ? <DraftMark /> : null}
              </p>
            ) : null}
          </article>
        ))}
      </div>

      {SHOW_DRAFT_MARKS && placeholders.length > 0 ? (
        <div className="mt-4 grid gap-3 sm:grid-cols-3">
          {placeholders.map((label) => (
            <div key={label} className="rounded-xl border border-dashed border-amber-500 p-4 text-sm">
              <p className="font-bold text-[var(--color-primary)]">
                {label}
                <DraftMark />
              </p>
              <p className="mt-1.5 text-xs text-[var(--color-text-muted)]">{delivered.placeholder_text}</p>
            </div>
          ))}
        </div>
      ) : null}

      {delivered.note ? (
        <p className="mt-4 text-xs leading-relaxed text-[var(--color-text-muted)]">※ {delivered.note}</p>
      ) : null}
    </div>
  );
}
