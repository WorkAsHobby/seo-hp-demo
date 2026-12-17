import { getSiteSpec } from "@/lib/site-spec";

function renderMarker(text: string, isWah: boolean) {
  const first = text.slice(0, 1);
  const rest = text.slice(1).trim();
  if (first === "◎" || first === "○" || first === "△") {
    const markerClass = isWah
      ? "bg-[var(--color-contrast-cta)] text-white"
      : first === "○"
        ? "bg-[#E2E6EC] text-[#121213]"
        : "bg-[#F0F1F4] text-[#595D66]";
    return (
      <div className="flex items-start gap-2.5">
        <span
          className={`mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-bold ${markerClass}`}
        >
          {first}
        </span>
        <span className="text-[13px] leading-relaxed">{rest}</span>
      </div>
    );
  }
  return <span className="text-[13px] leading-relaxed">{text}</span>;
}

export function ComparisonTable() {
  const { comparison_table } = getSiteSpec().reasons;
  const competitorHeaders = comparison_table.columns.slice(1);

  return (
    <div>
      <h2 className="text-xl font-bold tracking-tight text-[#121213] md:text-2xl">
        {comparison_table.title}
      </h2>
      {comparison_table.subtitle ? (
        <p className="mt-2 text-sm text-[var(--color-text-muted)]">
          {comparison_table.subtitle}
        </p>
      ) : null}

      {/* SP (390px) Dedicated Comparison Cards — Zero horizontal scroll */}
      <div className="mt-6 space-y-4 md:hidden" data-testid="sp-comparison-cards">
        {comparison_table.rows.map((row) => (
          <article
            key={row.axis}
            className="overflow-hidden rounded-2xl border border-[var(--color-border-subtle)] bg-white shadow-[0_4px_16px_rgba(18,18,19,0.04)]"
          >
            <div className="border-b border-[var(--color-border-subtle)] bg-[#121213] px-4 py-3">
              <h3 className="text-sm font-bold text-white">{row.axis}</h3>
            </div>
            <dl className="divide-y divide-[var(--color-border-subtle)]">
              {row.values.map((val, idx) => {
                const isWah = idx === 0;
                const colLabel = competitorHeaders[idx] ?? "";
                return (
                  <div
                    key={`${row.axis}-sp-${colLabel}`}
                    className={`px-4 py-3.5 ${
                      isWah ? "bg-[#FFF7F2]" : "bg-white"
                    }`}
                  >
                    <dt
                      className={`text-xs font-bold ${
                        isWah
                          ? "text-[var(--color-contrast-cta)]"
                          : "text-[var(--color-text-muted)]"
                      }`}
                    >
                      {colLabel}
                      {isWah ? (
                        <span className="ml-2 inline-block rounded-full bg-[var(--color-contrast-cta)] px-2 py-0.5 text-[10px] font-bold text-white">
                          当社
                        </span>
                      ) : null}
                    </dt>
                    <dd
                      className={`mt-1.5 ${
                        isWah
                          ? "font-semibold text-[#121213]"
                          : "text-[var(--color-text-muted)]"
                      }`}
                    >
                      {renderMarker(val, isWah)}
                    </dd>
                  </div>
                );
              })}
            </dl>
          </article>
        ))}
      </div>

      {/* PC Table (md and up) */}
      <div className="mt-6 hidden overflow-hidden rounded-2xl border border-[var(--color-border-subtle)] bg-white md:block">
        <table className="w-full border-collapse text-left">
          <thead>
            <tr>
              {comparison_table.columns.map((col, idx) => {
                const isWah = idx === 1;
                return (
                  <th
                    key={col}
                    scope="col"
                    className={`px-5 py-4 text-sm font-bold tracking-wide ${
                      idx === 0
                        ? "w-[17%] border-b border-[var(--color-border-subtle)] bg-[var(--color-surface-tint)] text-[#121213]"
                        : isWah
                          ? "w-[26%] border-b border-[#121213] bg-[#121213] text-white"
                          : "w-[19%] border-b border-[var(--color-border-subtle)] bg-[var(--color-surface-tint)] text-[var(--color-text-muted)]"
                    }`}
                  >
                    {col}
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
                  className="bg-[var(--color-surface-tint)]/60 px-5 py-4 align-top text-sm font-bold text-[#121213]"
                >
                  {row.axis}
                </th>
                {row.values.map((val, idx) => {
                  const isWah = idx === 0;
                  return (
                    <td
                      key={`${row.axis}-${idx}`}
                      className={`px-5 py-4 align-top ${
                        isWah
                          ? "bg-[#FFF7F2] font-medium text-[#121213]"
                          : "bg-white text-[var(--color-text-muted)]"
                      }`}
                    >
                      {renderMarker(val, isWah)}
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
