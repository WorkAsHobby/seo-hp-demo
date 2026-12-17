import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getSiteSpec } from "@/lib/site-spec";

interface SwitchingScenariosProps {
  readonly surface?: "light" | "tint";
  readonly embedded?: boolean;
}

export function SwitchingScenarios({
  surface = "light",
  embedded = false,
}: SwitchingScenariosProps) {
  const spec = getSiteSpec();
  const data = spec.switching_scenarios;

  const content = (
    <>
      <div className="max-w-3xl">
        <div className="wah-accent-rule mb-4 w-12" />
        {data.eyebrow ? (
          <p className="text-xs font-bold tracking-wide text-[var(--color-contrast-cta)]">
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

      <div className="mt-8 grid gap-5 md:grid-cols-2">
        {data.items.map((item) => (
          <article
            key={item.number}
            className="flex flex-col justify-between overflow-hidden rounded-2xl border border-[var(--color-border-subtle)] bg-white shadow-[0_4px_18px_rgba(18,18,19,0.04)]"
          >
            <div className="border-b border-[var(--color-border-subtle)] bg-[var(--color-surface-tint)]/80 px-5 py-4 sm:px-6">
              <div className="flex items-start gap-3">
                <span className="font-num mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#121213] text-xs font-bold text-white">
                  {item.number}
                </span>
                <h3 className="text-base font-bold leading-snug text-[#121213]">
                  {item.trigger_title}
                </h3>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-[var(--color-text-muted)]">
                {item.market_friction}
              </p>
            </div>

            <div className="flex flex-1 flex-col justify-between px-5 py-4 sm:px-6 sm:py-5">
              <div className="border-l-2 border-[var(--color-contrast-cta)] pl-3.5">
                <p className="text-xs font-bold text-[var(--color-contrast-cta)]">
                  WorkAsHobbyでの解決アプローチ
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-[#121213]">
                  {item.our_solution}
                </p>
              </div>

              {item.related_url ? (
                <div className="mt-4 pt-1">
                  <Link
                    href={item.related_url}
                    className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap text-xs font-bold text-[#0d7596] transition-colors hover:text-[#121213]"
                  >
                    <span>関連するAI支援を見る</span>
                    <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  </Link>
                </div>
              ) : null}
            </div>
          </article>
        ))}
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
