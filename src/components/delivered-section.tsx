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

      {delivered.pillars && delivered.pillars.length > 0 ? (
        <div className="mt-6 grid gap-4 lg:grid-cols-3">
          {delivered.pillars.map((pillar, idx) => (
            <article
              key={pillar.title}
              className="rounded-2xl border border-[var(--color-border-subtle)] bg-white p-6 sm:p-7"
            >
              <span className="font-num text-2xl font-bold leading-none text-[var(--color-contrast-cta)]">
                {String(idx + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-3 text-lg font-bold leading-snug text-[var(--color-primary)]">
                {pillar.title}
              </h3>
              <p className="mt-2.5 text-sm leading-[1.85] text-[var(--color-text-muted)]">{pillar.body}</p>
              {pillar.quote ? (
                <blockquote className="mt-4 border-l-2 border-[var(--color-contrast-cta)] pl-4 text-sm leading-[1.85] text-[var(--color-text-primary)]">
                  <p>{pillar.quote}</p>
                  {pillar.quote_source ? (
                    <footer className="mt-1.5 text-xs text-[var(--color-text-muted)]">
                      {pillar.quote_source}
                      <DraftMark />
                    </footer>
                  ) : null}
                </blockquote>
              ) : null}
            </article>
          ))}
        </div>
      ) : null}

      {delivered.items_heading ? (
        <h3 className="mt-10 text-base font-bold text-[var(--color-primary)]">{delivered.items_heading}</h3>
      ) : null}

      <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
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
