import { getSiteSpec } from "@/lib/site-spec";

export function AxesComparison() {
  const axes = getSiteSpec().reasons.axes_comparison;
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
    </div>
  );
}
