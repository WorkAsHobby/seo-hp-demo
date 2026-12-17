import { getSiteSpec } from "@/lib/site-spec";

function renderMarker(text: string, isWah: boolean) {
  const first = text.slice(0, 1);
  const rest = text.slice(1).trim();
  if (first === "◎" || first === "○" || first === "△") {
    const markerClass = isWah
      ? "bg-[var(--color-contrast-cta)] text-white"
      : first === "○"
        ? "bg-[#E2E6EC] text-[#121213]"
        : "bg-[#F0F1F4] text-[#6B707B]";
    return (
      <div className="flex items-start gap-2.5">
        <span
          className={`mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-bold ${markerClass}`}
        >
          {first}
        </span>
        <span className="text-xs leading-relaxed sm:text-[13px]">{rest}</span>
      </div>
    );
  }
  return <span className="text-xs leading-relaxed sm:text-[13px]">{text}</span>;
}

export function ComparisonTable() {
  const { comparison_table } = getSiteSpec().reasons;

  return (
    <div>
      <h3 className="text-xl font-bold tracking-tight text-[#121213] md:text-2xl">
        {comparison_table.title}
      </h3>
      <p className="mt-2 text-xs text-[var(--color-text-muted)] md:hidden">
        横にスクロールして全項目を比較できます
      </p>
      <div className="mt-5 overflow-x-auto rounded-2xl border border-[var(--color-border-subtle)] bg-white">
        <table className="w-full min-w-[740px] border-collapse text-left">
          <thead>
            <tr>
              {comparison_table.columns.map((col, idx) => {
                const isWah = idx === 1;
                return (
                  <th
                    key={col}
                    scope="col"
                    className={`px-4 py-4 text-xs font-bold tracking-wide sm:px-5 sm:text-sm ${
                      idx === 0
                        ? "w-[17%] border-b border-[var(--color-border-subtle)] bg-[var(--color-surface-tint)] text-[#121213]"
                        : isWah
                          ? "w-[25%] border-b border-[#121213] bg-[#121213] text-white"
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
                  className="bg-[var(--color-surface-tint)]/55 px-4 py-4 align-top text-xs font-bold text-[#121213] sm:px-5 sm:text-sm"
                >
                  {row.axis}
                </th>
                {row.values.map((val, idx) => {
                  const isWah = idx === 0;
                  return (
                    <td
                      key={`${row.axis}-${idx}`}
                      className={`px-4 py-4 align-top sm:px-5 ${
                        isWah
                          ? "bg-[#FFF8F5] font-medium text-[#121213]"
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
