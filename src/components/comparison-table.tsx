import { getSiteSpec } from "@/lib/site-spec";

function renderMarker(text: string, isSelf: boolean, compact = false) {
  const first = text.slice(0, 1);
  const rest = text.slice(1).trim();
  if (first === "◎" || first === "○" || first === "△") {
    const markerClass = isSelf
      ? "bg-[var(--color-contrast-cta)] text-white"
      : first === "◎"
        ? "bg-[var(--color-primary)]/12 text-[var(--color-primary)]"
        : first === "○"
          ? "bg-[#E2E8F0] text-[var(--color-primary)]"
          : "bg-[#F1F5F9] text-[var(--color-text-muted)]";
    return (
      <div className={`flex items-start ${compact ? "gap-2" : "gap-2.5"}`}>
        <span
          className={`mt-0.5 inline-flex shrink-0 items-center justify-center rounded-full font-bold ${
            compact ? "h-5 w-5 text-[11px]" : "h-6 w-6 text-xs"
          } ${markerClass}`}
        >
          {first}
        </span>
        <span className={compact ? "text-xs leading-[1.65]" : "text-[13px] leading-relaxed"}>
          {rest}
        </span>
      </div>
    );
  }
  return (
    <span className={compact ? "text-xs leading-[1.65]" : "text-[13px] leading-relaxed"}>
      {text}
    </span>
  );
}

export function ComparisonTable() {
  const { comparison_table } = getSiteSpec().reasons;
  const competitorHeaders = comparison_table.columns.slice(1);
  const isFiveOrMoreTargets = competitorHeaders.length >= 5;

  function columnWidthClass(idx: number) {
    if (isFiveOrMoreTargets) {
      if (idx === 0) return "w-[14%]";
      if (idx === 1) return "w-[20%]";
      return "w-[16.5%]";
    }
    if (idx === 0) return "w-[16%]";
    if (idx === 1) return "w-[26%]";
    return "";
  }

  return (
    <div>
      <h2 className="text-xl font-bold tracking-tight text-[var(--color-primary)] md:text-2xl">
        {comparison_table.title}
      </h2>
      <p className="mt-2 text-sm text-[var(--color-text-muted)]">
        {comparison_table.subtitle}
      </p>

      {/* SP (390px) & Tablet (<1024px) Dedicated Comparison Cards — Zero horizontal scroll */}
      <div className="mt-6 space-y-4 lg:hidden" data-testid="sp-comparison-cards">
        {comparison_table.rows.map((row) => (
          <article
            key={row.axis}
            className="overflow-hidden rounded-2xl border border-[var(--color-border-subtle)] bg-white shadow-[0_4px_16px_rgba(19,41,75,0.04)]"
          >
            <div className="border-b border-[var(--color-border-subtle)] bg-[var(--color-primary)] px-4 py-3">
              <h3 className="text-sm font-bold text-white">{row.axis}</h3>
            </div>
            <dl className="divide-y divide-[var(--color-border-subtle)]">
              {row.values.map((val, idx) => {
                const isSelf = idx === 0;
                const colLabel = competitorHeaders[idx] ?? "";
                return (
                  <div
                    key={`${row.axis}-sp-${colLabel}`}
                    className={`px-4 py-3.5 ${
                      isSelf ? "bg-[#FFF7F2]" : "bg-white"
                    }`}
                  >
                    <dt
                      className={`text-xs font-bold ${
                        isSelf
                          ? "text-[var(--color-contrast-cta)]"
                          : "text-[var(--color-text-muted)]"
                      }`}
                    >
                      {colLabel}
                      {isSelf ? (
                        <span className="ml-2 inline-block rounded-full bg-[var(--color-contrast-cta)] px-2 py-0.5 text-[10px] font-bold text-white">
                          当社
                        </span>
                      ) : null}
                    </dt>
                    <dd
                      className={`mt-1.5 ${
                        isSelf
                          ? "font-semibold text-[var(--color-text-primary)]"
                          : "text-[var(--color-text-muted)]"
                      }`}
                    >
                      {renderMarker(val, isSelf)}
                    </dd>
                  </div>
                );
              })}
            </dl>
          </article>
        ))}
      </div>

      {/* PC Table (lg / 1024px and up, optimized for 1440px 5-target grid) */}
      <div className="mt-6 hidden overflow-hidden rounded-2xl border border-[var(--color-border-subtle)] bg-white shadow-[0_6px_24px_rgba(19,41,75,0.04)] lg:block">
        <table className="w-full table-fixed border-collapse text-left">
          <thead>
            <tr>
              {comparison_table.columns.map((col, idx) => {
                const isSelf = idx === 1;
                return (
                  <th
                    key={col}
                    scope="col"
                    className={`align-bottom font-bold leading-snug tracking-normal [word-break:auto-phrase] ${columnWidthClass(idx)} ${
                      isFiveOrMoreTargets ? "px-3 py-3.5 text-[12.5px]" : "px-5 py-4 text-sm"
                    } ${
                      idx === 0
                        ? "border-b border-[var(--color-border-subtle)] bg-[var(--color-surface-tint)] text-[var(--color-primary)]"
                        : isSelf
                          ? "border-b border-[var(--color-primary)] bg-[var(--color-primary)] text-white"
                          : "border-b border-l border-[var(--color-border-subtle)] bg-[var(--color-surface-tint)] text-[var(--color-text-muted)]"
                    }`}
                  >
                    {isSelf ? (
                      <div className="flex flex-col gap-1">
                        <span className="inline-block w-fit rounded-full bg-[var(--color-contrast-cta)] px-2 py-0.5 text-[10px] font-bold text-white">
                          当社
                        </span>
                        <span>{col}</span>
                      </div>
                    ) : (
                      col
                    )}
                  </th>
                );
              })}
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--color-border-subtle)]">
            {comparison_table.rows.map((row) => (
              <tr key={row.axis}>
                <th
                  scope="row"
                  className={`bg-[var(--color-surface-tint)]/60 align-top font-bold leading-snug text-[var(--color-primary)] [word-break:auto-phrase] ${
                    isFiveOrMoreTargets ? "px-3 py-4 text-[12.5px]" : "px-5 py-4 text-sm"
                  }`}
                >
                  {row.axis}
                </th>
                {row.values.map((val, idx) => {
                  const isSelf = idx === 0;
                  return (
                    <td
                      key={`${row.axis}-${idx}`}
                      className={`align-top ${
                        isFiveOrMoreTargets ? "px-3.5 py-4" : "px-5 py-4"
                      } ${
                        isSelf
                          ? "border-x border-[var(--color-contrast-cta)]/25 bg-[#FFF7F2] font-medium text-[var(--color-text-primary)]"
                          : "border-l border-[var(--color-border-subtle)]/70 bg-white text-[var(--color-text-muted)]"
                      }`}
                    >
                      {renderMarker(val, isSelf, isFiveOrMoreTargets)}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
