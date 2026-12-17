import { Info } from "lucide-react";
import { SpecIcon } from "@/components/icon-map";
import { getSiteSpec } from "@/lib/site-spec";

interface SecurityGovernanceSectionProps {
  readonly surface?: "light" | "tint";
  readonly embedded?: boolean;
}

export function SecurityGovernanceSection({
  surface = "tint",
  embedded = false,
}: SecurityGovernanceSectionProps) {
  const data = getSiteSpec().security_governance;

  const content = (
    <>
      <div className="max-w-3xl">
        <div className="wah-accent-rule mb-4 w-12" />
        {data.eyebrow ? (
          <p className="text-xs font-bold tracking-wide text-[#0d7596]">
            {data.eyebrow}
          </p>
        ) : null}
        <h2 className="mt-1.5 text-2xl font-bold leading-snug tracking-tight text-[#121213] md:text-[30px]">
          {data.heading}
        </h2>
        <p className="mt-2.5 text-sm leading-relaxed text-[var(--color-text-muted)] md:text-[15px]">
          {data.lead}
        </p>
      </div>

      <div className="mt-8 grid gap-4 md:grid-cols-2">
        {data.items.map((item) => (
          <div
            key={item.title}
            className="flex items-start gap-4 rounded-2xl border border-[var(--color-border-subtle)] bg-white p-5 sm:p-6"
          >
            <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#121213] text-[#33B6DE]">
              <SpecIcon name={item.icon_name} className="h-5 w-5" />
            </span>
            <div>
              <h3 className="text-base font-bold leading-snug text-[#121213]">
                {item.title}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[var(--color-text-muted)]">
                {item.description}
              </p>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-5 flex items-start gap-3 rounded-xl border border-[var(--color-border-subtle)] bg-white px-5 py-4 text-xs leading-relaxed text-[var(--color-text-muted)] sm:text-[13px]">
        <Info
          className="mt-0.5 h-4 w-4 shrink-0 text-[#0d7596]"
          aria-hidden="true"
        />
        <p>
          <span className="font-bold text-[#121213]">
            外部AI・クラウド利用時の境界について：
          </span>
          {data.boundary_note}
        </p>
      </div>
    </>
  );

  if (embedded) {
    return <div>{content}</div>;
  }

  return (
    <section
      className={`section-pad ${
        surface === "tint"
          ? "bg-[var(--color-surface-tint)]"
          : "bg-[var(--color-surface-light)]"
      }`}
    >
      <div className="container-main">{content}</div>
    </section>
  );
}
