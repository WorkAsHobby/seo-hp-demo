import Link from "next/link";
import { ArrowRight, FileText } from "lucide-react";
import { assetUrl, getSiteSpec } from "@/lib/site-spec";

interface CtaBandProps {
  readonly heading?: string;
  readonly body?: string;
  readonly showRepresentative?: boolean;
}

export function CtaBand({
  heading = "まずは1業務の棚卸しから、無料でご相談ください",
  body = "30分のオンライン相談または東京・品川拠点での対面相談に対応しています。現状の業務資料をもとに、着手順位と標準条件をその場で整理します。",
  showRepresentative = true,
}: CtaBandProps) {
  const spec = getSiteSpec();
  const rep = spec.company_profile.representative;

  return (
    <section className="bg-[var(--color-surface-dark)] py-16 text-white md:py-20">
      <div className="container-main">
        <div className="grid items-center gap-8 rounded-2xl border border-white/12 bg-white/[0.04] p-7 sm:p-10 lg:grid-cols-12 lg:p-12">
          <div className="lg:col-span-7">
            {showRepresentative ? (
              <div className="mb-5 flex items-center gap-3.5">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={assetUrl(rep.photo_asset)}
                  alt={`${rep.title} ${rep.name}`}
                  width={56}
                  height={56}
                  className="h-14 w-14 rounded-full object-cover ring-2 ring-[var(--color-brand-coral)]/60"
                />
                <div className="text-xs leading-snug">
                  <p className="font-semibold text-[var(--color-brand-coral)]">
                    初回相談 30分無料・1営業日以内にご返信
                  </p>
                  <p className="mt-0.5 text-white/85">
                    {rep.title} {rep.name}／実務担当チームが直接お伺いします
                  </p>
                </div>
              </div>
            ) : null}
            <h2 className="text-2xl font-bold leading-snug tracking-tight text-white md:text-3xl">
              {heading}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-white/75 md:text-base">
              {body}
            </p>
          </div>

          <div className="flex flex-col gap-3.5 lg:col-span-5 lg:items-end">
            <Link
              href={spec.hero_fv.primary_cta.url}
              className="btn-cta-primary w-full lg:w-auto lg:min-w-[280px]"
            >
              <span>{spec.hero_fv.primary_cta.label}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href={spec.hero_fv.secondary_cta.url}
              className="btn-cta-secondary-dark w-full lg:w-auto lg:min-w-[280px]"
            >
              <FileText className="h-4 w-4" aria-hidden="true" />
              <span>{spec.hero_fv.secondary_cta.label}</span>
            </Link>
            <p className="text-xs text-white/60 lg:text-right">
              しつこい営業や無断の追加請求は一切行いません
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
