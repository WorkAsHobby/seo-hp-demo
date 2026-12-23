import { DraftMark } from "@/components/draft-mark";
import { getSiteSpec } from "@/lib/site-spec";

export function AxesComparison() {
  const reasons = getSiteSpec().reasons;
  const axes = reasons.axes_comparison;
  const voice = reasons.voice_axes;
  if (!axes) return null;

  return (
    <div>
      <h2 className="text-xl font-bold tracking-tight text-[var(--color-primary)] md:text-2xl">
        {axes.title}
      </h2>
      <p className="mt-2 text-sm leading-[1.85] text-[var(--color-text-muted)]">{axes.subtitle}</p>

      <div className="mt-6 overflow-hidden rounded-2xl border border-[var(--color-border-subtle)] bg-white">
        <div className="hidden grid-cols-[11rem_1fr_1fr] bg-[var(--color-primary)] text-sm font-bold text-white md:grid">
          <div className="p-4">{axes.column_labels[0]}</div>
          <div className="p-4">{axes.column_labels[1]}</div>
          <div className="p-4">{axes.column_labels[2]}</div>
        </div>
        {axes.rows.map((row) => (
          <div
            key={row.label}
            className="grid border-t border-[var(--color-border-subtle)] text-sm leading-[1.85] first:border-t-0 md:grid-cols-[11rem_1fr_1fr]"
          >
            <div className="bg-[var(--color-surface-tint)] p-4 font-bold text-[var(--color-primary)] md:bg-transparent">
              {row.label}
            </div>
            <div className="bg-[#FFF7F2] p-4 text-[var(--color-text-primary)]">
              <span className="mb-1 block text-xs font-bold text-[var(--color-contrast-cta)] md:hidden">
                {axes.column_labels[1]}
              </span>
              {row.ours}
            </div>
            <div className="p-4 text-[var(--color-text-muted)]">
              <span className="mb-1 block text-xs font-bold md:hidden">{axes.column_labels[2]}</span>
              {row.others}
            </div>
          </div>
        ))}
      </div>
      {axes.footnote ? (
        <p className="mt-4 text-xs leading-relaxed text-[var(--color-text-muted)]">※ {axes.footnote}</p>
      ) : null}

      {voice ? (
        <div className="mt-10">
          <h3 className="text-lg font-bold tracking-tight text-[var(--color-primary)] md:text-xl">
            {voice.title}
            {voice.draft ? <DraftMark /> : null}
          </h3>
          <p className="mt-2 text-sm leading-[1.85] text-[var(--color-text-muted)]">{voice.subtitle}</p>

          <div className="mt-5 overflow-hidden rounded-2xl border border-[var(--color-border-subtle)] bg-white">
            <div className="hidden grid-cols-[11rem_1fr_1fr] bg-[var(--color-primary)] text-sm font-bold text-white md:grid">
              <div className="p-4">{voice.column_labels[0]}</div>
              <div className="p-4">{voice.column_labels[1]}</div>
              <div className="p-4">{voice.column_labels[2]}</div>
            </div>
            {voice.rows.map((row) => (
              <div
                key={row.label}
                className="grid border-t border-[var(--color-border-subtle)] text-sm leading-[1.85] first:border-t-0 md:grid-cols-[11rem_1fr_1fr]"
              >
                <div className="bg-[var(--color-surface-tint)] p-4 font-bold text-[var(--color-primary)] md:bg-transparent">
                  {row.label}
                </div>
                <div className="p-4 text-[var(--color-text-primary)]">
                  <span className="mb-1 block text-xs font-bold text-[var(--color-text-muted)] md:hidden">
                    {voice.column_labels[1]}
                  </span>
                  {row.ask}
                </div>
                <div className="bg-[#FFF7F2] p-4 text-[var(--color-text-primary)]">
                  <span className="mb-1 block text-xs font-bold text-[var(--color-contrast-cta)] md:hidden">
                    {voice.column_labels[2]}
                  </span>
                  <p>{row.ours}</p>
                  {row.quote ? (
                    <blockquote className="mt-2.5 border-l-2 border-[var(--color-contrast-cta)] pl-3 text-[13px] leading-[1.8]">
                      <p>{row.quote}</p>
                      {row.quote_source ? (
                        <footer className="mt-1 text-xs text-[var(--color-text-muted)]">{row.quote_source}</footer>
                      ) : null}
                    </blockquote>
                  ) : null}
                </div>
              </div>
            ))}
          </div>
          {voice.footnote ? (
            <p className="mt-4 text-xs leading-relaxed text-[var(--color-text-muted)]">※ {voice.footnote}</p>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
