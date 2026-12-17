import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { getSiteSpec } from "@/lib/site-spec";

interface PricingCardProps {
  readonly id?: string;
  readonly showCta?: boolean;
}

export function PricingCard({ id, showCta = true }: PricingCardProps) {
  const { standard_pricing } = getSiteSpec();

  return (
    <div
      id={id}
      className="overflow-hidden rounded-2xl border border-[#121213]/15 bg-white shadow-[0_8px_32px_rgba(18,18,19,0.05)]"
    >
      <div className="wah-accent-rule w-full" />
      <div className="grid gap-8 p-6 sm:p-9 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-7">
          <span className="inline-block rounded-full bg-[#121213] px-3 py-1 text-xs font-semibold text-white">
            標準料金プラン
          </span>
          <h3 className="mt-3 text-xl font-bold text-[#121213] sm:text-2xl">
            {standard_pricing.plan_name}
          </h3>
          <p className="mt-2.5 text-sm leading-relaxed text-[var(--color-text-muted)]">
            {standard_pricing.summary_line}
          </p>

          <dl className="mt-6 grid gap-4 border-t border-[var(--color-border-subtle)] pt-5 sm:grid-cols-12">
            <div className="sm:col-span-5">
              <dt className="text-xs font-semibold text-[var(--color-text-muted)]">
                対象範囲・基本期間
              </dt>
              <dd className="mt-1 text-sm font-bold text-[#121213]">
                {standard_pricing.scope}／{standard_pricing.duration}
              </dd>
            </div>
            <div className="sm:col-span-7">
              <dt className="text-xs font-semibold text-[var(--color-text-muted)]">
                お支払い条件
              </dt>
              <dd className="mt-1 text-sm font-bold text-[#121213]" style={{ wordBreak: "auto-phrase" }}>
                {standard_pricing.payment_note}
              </dd>
            </div>
          </dl>

          <p className="mt-4 text-xs leading-relaxed text-[var(--color-text-muted)]">
            ※ {standard_pricing.additional_note}
          </p>
        </div>

        <div className="rounded-xl bg-[var(--color-surface-tint)] p-6 lg:col-span-5">
          <p className="text-xs font-semibold text-[var(--color-text-muted)]">
            月額料金
          </p>
          <p className="mt-1 flex items-baseline gap-1.5">
            <span className="font-num text-3xl font-bold tracking-tight text-[#121213] sm:text-4xl">
              {standard_pricing.monthly_fee}
            </span>
            <span className="text-xs font-medium text-[var(--color-text-muted)]">
              {standard_pricing.monthly_tax_note}
            </span>
          </p>

          <div className="mt-4 border-t border-[var(--color-border-subtle)] pt-4">
            <p className="text-xs font-semibold text-[var(--color-text-muted)]">
              初期費用
            </p>
            <p className="mt-1 text-base font-bold text-[#121213]">
              {standard_pricing.initial_fee}
            </p>
            <p className="mt-1.5 inline-flex items-center gap-1.5 rounded-md bg-[#FFF2EC] px-2.5 py-1 text-xs font-bold text-[var(--color-contrast-cta)]">
              <CheckCircle2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{standard_pricing.initial_fee_exemption}</span>
            </p>
          </div>

          {showCta ? (
            <div className="mt-6">
              <Link href="/contact/" className="btn-cta-primary w-full">
                <span>対象業務と見積を相談する</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}
