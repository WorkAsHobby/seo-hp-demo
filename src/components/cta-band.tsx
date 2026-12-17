import Link from "next/link";
import { ArrowRight, FileText } from "lucide-react";
import { getSiteSpec } from "@/lib/site-spec";

interface CtaBandProps {
  readonly heading?: string;
  readonly body?: string;
}

export function CtaBand({
  heading = "まずは1業務の棚卸しから、無料でご相談ください",
  body = "30分のオンライン相談または東京・品川拠点での対面相談に対応しています。現状の業務資料をもとに、着手順位と標準条件をその場で整理します。",
}: CtaBandProps) {
  const spec = getSiteSpec();
  const rep = spec.company_profile.representative;

  return (
    <section className="bg-[var(--color-surface-dark)] py-16 text-white md:py-20">
      <div className="container-main">
        <div className="grid items-center gap-8 rounded-2xl border border-white/12 bg-white/[0.04] p-7 sm:p-10 lg:grid-cols-12 lg:p-12">
          <div className="lg:col-span-7">
            <p className="inline-flex shrink-0 items-center rounded-full border border-[var(--color-brand-coral)]/35 bg-[var(--color-brand-coral)]/15 px-3.5 py-1 text-xs font-semibold text-[var(--color-brand-coral)]">
              初回相談 30分無料・1営業日以内にご返信
            </p>
            <h2 className="mt-4 text-2xl font-bold leading-snug tracking-tight text-white md:text-3xl">
              {heading}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-white/80 md:text-base">
              {body}
            </p>
            <p className="mt-4 text-xs text-white/70">
              {spec.company_profile.legal_name} {rep.title} {rep.name}・実務担当チームが直接お伺いします
            </p>
          </div>

          <div className="flex flex-col gap-3.5 lg:col-span-5 lg:items-end">
            <Link
              href={spec.hero_fv.primary_cta.url}
              className="btn-cta-primary w-full lg:w-auto lg:min-w-[280px]"
            >
              <span>{spec.hero_fv.primary_cta.label}</span>
              <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </Link>
            <Link
              href={spec.hero_fv.secondary_cta.url}
              className="btn-cta-secondary-dark w-full lg:w-auto lg:min-w-[280px]"
            >
              <FileText className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{spec.hero_fv.secondary_cta.label}</span>
            </Link>
            <p className="text-xs text-white/65 lg:text-right">
              しつこい営業や無断の追加請求は一切行いません
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
