import { getSiteSpec } from "@/lib/site-spec";

interface ConsultationTakeawaysStripProps {
  readonly variant?: "default" | "compact";
}

export function ConsultationTakeawaysStrip({
  variant = "default",
}: ConsultationTakeawaysStripProps) {
  const data = getSiteSpec().consultation_takeaways;
  if (!data.items || data.items.length === 0) {
    return null;
  }
  const isCompact = variant === "compact";

  return (
    <div
      className={`rounded-2xl border border-[var(--color-border-subtle)] bg-white ${
        isCompact ? "p-5 sm:p-6" : "p-6 sm:p-8"
      }`}
    >
      <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
        <div>
          <span className="inline-block rounded-full bg-[var(--color-primary)] px-3 py-1 text-xs font-semibold text-white">
            {data.duration_label}
          </span>
          <h2
            className={`mt-2.5 font-bold tracking-tight text-[var(--color-primary)] ${
              isCompact ? "text-lg sm:text-xl" : "text-xl sm:text-2xl"
            }`}
          >
            {data.heading}
          </h2>
          <p className="mt-1.5 text-sm leading-relaxed text-[var(--color-text-muted)]">
            {data.lead}
          </p>
        </div>
      </div>

      <div className="mt-5 grid gap-4 md:grid-cols-3">
        {data.items.map((item) => (
          <div
            key={item.number}
            className="rounded-xl border border-[var(--color-border-subtle)] bg-[var(--color-surface-tint)]/70 p-4 sm:p-5"
          >
            <span className="font-num text-xl font-bold text-[var(--color-contrast-cta)]">
              {item.number}
            </span>
            <h3 className="mt-1.5 text-sm font-bold leading-snug text-[var(--color-primary)] sm:text-[15px]">
              {item.title}
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-[var(--color-text-muted)] sm:text-[13px]">
              {item.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
