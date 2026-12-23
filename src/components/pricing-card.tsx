import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { getSiteSpec } from "@/lib/site-spec";

interface PricingCardProps {
  readonly id?: string;
  readonly showCta?: boolean;
}

export function PricingCard({ id, showCta = true }: PricingCardProps) {
  const spec = getSiteSpec();
  const pricing = spec.standard_pricing;
  const paymentOptions = pricing.payment_options ?? [];

  return (
    <div
      id={id}
      className="overflow-hidden rounded-2xl border border-[var(--color-border-subtle)] bg-white shadow-[0_8px_32px_rgba(19,41,75,0.05)]"
    >
      <div className="brand-accent-rule w-full" />
      <div className="grid grid-cols-1 gap-8 p-6 sm:p-9 lg:grid-cols-12 lg:items-start">
        <div className="min-w-0 lg:col-span-7">
          <span className="inline-block rounded-full bg-[var(--color-primary)] px-3 py-1 text-xs font-semibold text-white">
            標準料金プラン
          </span>
          <h3 className="mt-3 text-xl font-bold text-[var(--color-primary)] sm:text-2xl">
            {pricing.plan_name}
          </h3>
          <p className="mt-2.5 text-sm leading-relaxed text-[var(--color-text-muted)]">
            {pricing.summary_line}
          </p>

          <dl className="mt-6 grid gap-4 border-t border-[var(--color-border-subtle)] pt-5 sm:grid-cols-12">
            <div className="sm:col-span-5">
              <dt className="text-xs font-semibold text-[var(--color-text-muted)]">
                対象範囲・基本期間
              </dt>
              <dd className="mt-1 text-sm font-bold text-[var(--color-text-primary)]">
                {pricing.scope}／{pricing.duration}
              </dd>
            </div>
            <div className="sm:col-span-7">
              <dt className="text-xs font-semibold text-[var(--color-text-muted)]">
                お支払い条件
              </dt>
              <dd className="mt-1 text-sm font-bold text-[var(--color-text-primary)]">
                {pricing.payment_note}
              </dd>
            </div>
          </dl>

          {paymentOptions.length > 0 ? (
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {paymentOptions.map((opt, idx) => {
                const isHighlighted = idx === 0 || Boolean(opt.badge);
                return (
                  <div
                    key={opt.label}
                    className={`rounded-xl border p-4 ${
                      isHighlighted
                        ? "border-[var(--color-contrast-cta)]/45 bg-[#FFF8F4]"
                        : "border-[var(--color-border-subtle)] bg-[var(--color-surface-tint)]/70"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-xs font-bold text-[var(--color-primary)]">
                        {opt.label}
                      </p>
                      {opt.badge ? (
                        <span className="shrink-0 whitespace-nowrap rounded-full bg-[var(--color-contrast-cta)] px-2 py-0.5 text-[10px] font-bold text-white">
                          {opt.badge}
                        </span>
                      ) : null}
                    </div>
                    <p className="font-num mt-2 text-2xl font-bold tracking-tight text-[var(--color-primary)]">
                      {opt.total_price_text}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-[var(--color-text-muted)]">
                      {opt.breakdown_text}
                    </p>
                    {opt.note ? (
                      <p className="mt-1.5 text-[11px] font-medium text-[var(--color-contrast-cta)]">
                        {opt.note}
                      </p>
                    ) : null}
                  </div>
                );
              })}
            </div>
          ) : null}

          {pricing.contract_facts && pricing.contract_facts.length > 0 ? (
            <dl className="mt-5 grid gap-3 rounded-xl border border-[var(--color-border-subtle)] bg-white p-4 sm:grid-cols-3">
              {pricing.contract_facts.map((fact) => (
                <div key={fact.label}>
                  <dt className="text-xs font-semibold text-[var(--color-text-muted)]">{fact.label}</dt>
                  <dd className="mt-1 text-xs font-bold leading-relaxed text-[var(--color-text-primary)]">
                    {fact.value}
                  </dd>
                </div>
              ))}
            </dl>
          ) : null}

          {pricing.contract_note ? (
            <p className="mt-3 text-xs leading-relaxed text-[var(--color-text-muted)]">{pricing.contract_note}</p>
          ) : null}

          {pricing.additional_note ? (
            <p className="mt-4 text-xs leading-relaxed text-[var(--color-text-muted)]">
              ※ {pricing.additional_note}
            </p>
          ) : null}
        </div>

        <div className="min-w-0 rounded-xl border border-[var(--color-border-subtle)] bg-[var(--color-surface-tint)] p-6 lg:col-span-5">
          <p className="text-xs font-semibold text-[var(--color-text-muted)]">
            月額料金目安
          </p>
          <p className="mt-1 flex items-baseline gap-1.5">
            <span className="font-num text-3xl font-bold tracking-tight text-[var(--color-primary)] sm:text-4xl">
              {pricing.monthly_fee}
            </span>
            <span className="text-xs font-medium text-[var(--color-text-muted)]">
              {pricing.monthly_tax_note}
            </span>
          </p>

          <div className="mt-4 border-t border-[var(--color-border-subtle)] pt-4">
            <p className="text-xs font-semibold text-[var(--color-text-muted)]">
              初期診断・設計費
            </p>
            <p className="mt-1 text-base font-bold text-[var(--color-primary)]">
              {pricing.initial_fee}
            </p>
            {pricing.initial_fee_note ? (
              <p className="mt-1.5 inline-flex items-start gap-1.5 rounded-md bg-[#FFF4EC] px-2.5 py-1.5 text-xs font-semibold text-[var(--color-contrast-cta)]">
                <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{pricing.initial_fee_note}</span>
              </p>
            ) : null}
          </div>

          {showCta ? (
            <div className="mt-6">
              <Link
                href={spec.forms.customer_contact.url}
                className="btn-cta-primary w-full"
              >
                <span>対象業務とお見積りを相談する</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </Link>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}
