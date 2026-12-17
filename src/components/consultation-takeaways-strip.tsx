import { getSiteSpec } from "@/lib/site-spec";

interface ConsultationTakeawaysStripProps {
  readonly variant?: "default" | "compact";
}

export function ConsultationTakeawaysStrip({
  variant = "default",
}: ConsultationTakeawaysStripProps) {
  const data = getSiteSpec().consultation_takeaways;
  const isCompact = variant === "compact";

  return (
    <div
      className={`rounded-2xl border border-[var(--color-border-subtle)] bg-white ${
        isCompact ? "p-5 sm:p-6" : "p-6 sm:p-8"
      }`}
    >
      <div>
        <span className="inline-block rounded-full bg-[#121213] px-3 py-1 text-xs font-semibold text-white">
          {data.duration_label}
        </span>
        <h2
          className={`mt-2.5 font-bold tracking-tight text-[#121213] ${
            isCompact ? "text-lg sm:text-xl" : "text-xl sm:text-2xl"
          }`}
        >
          {data.heading}
        </h2>
        <p className="mt-1.5 text-sm leading-relaxed text-[var(--color-text-muted)]">
          {data.lead}
        </p>
      </div>

      <div className="mt-5 grid gap-4 md:grid-cols-3">
        {data.items.map((item) => (
          <div
            key={item.number}
            className="rounded-xl border border-[var(--color-border-subtle)] bg-[var(--color-surface-tint)]/75 p-4 sm:p-5"
          >
            <span className="font-num text-xl font-bold text-[var(--color-brand-coral)]">
              {item.number}
            </span>
            <h3 className="mt-1.5 text-sm font-bold leading-snug text-[#121213] sm:text-[15px]">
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
