import Link from "next/link";
import { ArrowRight, FileText } from "lucide-react";
import { getSiteSpec } from "@/lib/site-spec";

interface CtaBandProps {
  readonly heading?: string;
  readonly body?: string;
}

export function CtaBand({ heading, body }: CtaBandProps) {
  const spec = getSiteSpec();
  const rep = spec.company_profile.representative;
  const band = spec.cta_band;
  const showSecondary =
    spec.hero_fv.secondary_cta &&
    (spec.hero_fv.secondary_cta.url !== "/download/" ||
      spec.forms.document_download.enabled);

  return (
    <section className="bg-[var(--color-surface-dark)] py-14 text-white md:py-16">
      <div className="container-main">
        <div className="grid items-center gap-8 rounded-2xl border border-white/15 bg-white/[0.04] p-7 sm:p-10 lg:grid-cols-12 lg:p-11">
          <div className="lg:col-span-7">
            <p className="inline-flex shrink-0 items-center rounded-full border border-white/20 bg-white/10 px-3.5 py-1 text-xs font-semibold text-[#FDBA74]">
              {band.badge}
            </p>
            <h2 className="mt-4 text-2xl font-bold leading-snug tracking-tight text-white md:text-3xl">
              {heading ?? band.default_heading}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-white/80 md:text-base">
              {body ?? band.default_body}
            </p>
            <p className="mt-4 text-xs text-white/65">
              {spec.company_profile.legal_name} {rep.title} {rep.name}・実務担当チームが直接対応します
            </p>
          </div>

          <div className="flex flex-col gap-3 lg:col-span-5 lg:items-end">
            <Link
              href={spec.hero_fv.primary_cta.url}
              className="btn-cta-primary w-full lg:w-auto lg:min-w-[270px]"
            >
              <span>{spec.hero_fv.primary_cta.label}</span>
              <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </Link>
            {showSecondary ? (
              <Link
                href={spec.hero_fv.secondary_cta.url}
                className="btn-cta-secondary-dark w-full lg:w-auto lg:min-w-[270px]"
              >
                <FileText className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{spec.hero_fv.secondary_cta.label}</span>
              </Link>
            ) : null}
            <p className="text-xs text-white/65 lg:text-right">
              {band.reassurance_note}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
