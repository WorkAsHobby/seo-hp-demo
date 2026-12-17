import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { CtaBand } from "@/components/cta-band";
import { PricingCard } from "@/components/pricing-card";
import { SiteShell } from "@/components/site-shell";
import {
  breadcrumbJsonLd,
  organizationJsonLd,
  serviceJsonLd,
} from "@/lib/json-ld";
import { buildPageMetadata } from "@/lib/metadata";
import { getSiteSpec } from "@/lib/site-spec";

export function generateMetadata() {
  const spec = getSiteSpec();
  return buildPageMetadata(spec.pages_meta.service, "/service/");
}

export default function ServiceIndexPage() {
  const spec = getSiteSpec();
  const breadcrumbs = [
    { name: "ホーム", path: "/" },
    { name: "サービス一覧", path: "/service/" },
  ] as const;

  const jsonLd = [
    organizationJsonLd(),
    breadcrumbJsonLd(breadcrumbs),
    ...spec.services.map((s) => serviceJsonLd(s)),
  ];

  return (
    <SiteShell jsonLd={jsonLd}>
      <Breadcrumbs entries={breadcrumbs} />

      <section className="bg-[var(--color-surface-light)] py-12 md:py-20">
        <div className="container-main max-w-4xl">
          <div className="brand-accent-rule mb-5 w-12" />
          <h1 className="text-3xl font-bold tracking-tight text-[var(--color-primary)] md:text-4xl">
            {spec.pages_meta.service.h1}
          </h1>
          <p className="mt-4 text-[15px] leading-[1.85] text-[var(--color-text-muted)] md:text-base">
            {spec.pages_meta.service.description}
          </p>
        </div>
      </section>

      <section className="section-pad bg-[var(--color-surface-tint)]">
        <div className="container-main space-y-12">
          <div className="grid gap-6 md:grid-cols-2">
            {spec.services.map((service) => (
              <Link
                key={service.slug}
                href={service.url_path}
                className="group flex flex-col justify-between rounded-2xl border border-[var(--color-border-subtle)] bg-white p-7 transition-all hover:-translate-y-0.5 hover:border-[var(--color-primary)]/40 hover:shadow-[0_10px_28px_rgba(19,41,75,0.06)]"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full bg-[var(--color-surface-tint)] px-3 py-1 text-xs font-semibold text-[var(--color-primary)]">
                      {service.audience}
                    </span>
                    <span className="font-num text-sm font-bold text-[var(--color-text-muted)]">
                      {service.number}
                    </span>
                  </div>
                  <h2 className="mt-4 text-xl font-bold text-[var(--color-primary)] group-hover:text-[var(--color-contrast-cta)]">
                    {service.name}
                  </h2>
                  <p className="mt-2.5 text-sm leading-relaxed text-[var(--color-text-muted)]">
                    {service.short_summary}
                  </p>
                </div>
                <div className="mt-6 flex items-center justify-between gap-3 border-t border-[var(--color-border-subtle)] pt-4 text-xs">
                  <span className="font-semibold text-[var(--color-primary)]">
                    {service.pricing_guide.display_text}
                  </span>
                  <span className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap font-bold text-[var(--color-contrast-cta)]">
                    <span>詳細ページを見る</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            ))}
          </div>

          <PricingCard id="pricing" />
        </div>
      </section>

      <CtaBand />
    </SiteShell>
  );
}
