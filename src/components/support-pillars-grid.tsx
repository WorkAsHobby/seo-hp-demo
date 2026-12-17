import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SpecIcon } from "@/components/icon-map";
import type { SupportPillarSpec } from "@/lib/site-spec";

interface SupportPillarsGridProps {
  readonly eyebrow?: string;
  readonly heading: string;
  readonly lead: string;
  readonly pillars: readonly SupportPillarSpec[];
  readonly note?: string;
  readonly detailLinkLabel?: string;
  readonly detailLinkHref?: string;
}

export function SupportPillarsGrid({
  eyebrow,
  heading,
  lead,
  pillars,
  note,
  detailLinkLabel = "市場比較表・安全設計・お約束を見る",
  detailLinkHref = "/reason/",
}: SupportPillarsGridProps) {
  if (pillars.length === 0) return null;

  return (
    <section className="section-pad bg-[var(--color-surface-tint)]">
      <div className="container-main">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            {eyebrow ? (
              <p className="text-xs font-bold tracking-[0.14em] text-[var(--color-accent)]">
                {eyebrow}
              </p>
            ) : null}
            <h2 className="mt-2 text-2xl font-bold leading-snug tracking-tight text-[var(--color-primary)] md:text-[32px]">
              {heading}
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[var(--color-text-muted)]">
              {lead}
            </p>
          </div>
        </div>

        {/* Hairline 2x3 Icon Grid — Zero decorative images */}
        <div className="mt-10 grid gap-px overflow-hidden rounded-xl border border-[var(--color-border-subtle)] bg-[var(--color-border-subtle)] sm:grid-cols-2 lg:grid-cols-3">
          {pillars.map((pillar) => (
            <div
              key={pillar.title}
              className="flex flex-col bg-white p-6 sm:p-8"
            >
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[var(--color-border-subtle)] bg-[var(--color-surface-tint)]/70 text-[var(--color-primary)]">
                <SpecIcon name={pillar.icon_name} className="h-5 w-5" />
              </span>
              <h3 className="mt-5 text-base font-bold leading-snug text-[var(--color-primary)]">
                {pillar.title}
              </h3>
              <p className="mt-2 text-sm leading-[1.8] text-[var(--color-text-muted)]">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-6 flex flex-col items-start justify-between gap-3 border-t border-[var(--color-border-subtle)] pt-5 sm:flex-row sm:items-center">
          <p className="text-xs leading-relaxed text-[var(--color-text-muted)] sm:text-sm">
            {note ??
              "他類型との具体的な違い・安全設計・お約束できること／できないことも公開しています。"}
          </p>
          <Link
            href={detailLinkHref}
            className="inline-text-link inline-flex shrink-0 items-center gap-1 whitespace-nowrap text-sm"
          >
            <span>{detailLinkLabel}</span>
            <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
