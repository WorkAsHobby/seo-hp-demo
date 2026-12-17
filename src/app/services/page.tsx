import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { CtaBand } from "@/components/cta-band";
import { FaqAccordion } from "@/components/faq-accordion";
import { SpecIcon } from "@/components/icon-map";
import { PricingCard } from "@/components/pricing-card";
import { SiteShell } from "@/components/site-shell";
import {
  breadcrumbJsonLd,
  faqPageJsonLd,
  organizationJsonLd,
  serviceJsonLd,
} from "@/lib/json-ld";
import { buildPageMetadata } from "@/lib/metadata";
import { getFaqsForPage, getSiteSpec } from "@/lib/site-spec";

export function generateMetadata() {
  const spec = getSiteSpec();
  return buildPageMetadata(spec.pages_meta.services, "/services/");
}

export default function ServicesPage() {
  const spec = getSiteSpec();
  const faqs = getFaqsForPage("services");
  const breadcrumbs = [
    { name: "ホーム", path: "/" },
    { name: "サービス一覧・標準料金", path: "/services/" },
  ] as const;

  const jsonLd = [
    organizationJsonLd(),
    breadcrumbJsonLd(breadcrumbs),
    ...spec.services.map((s) => serviceJsonLd(s)),
    faqPageJsonLd(faqs),
  ];

  return (
    <SiteShell jsonLd={jsonLd}>
      <Breadcrumbs entries={breadcrumbs} />

      <section className="bg-white py-12 md:py-20">
        <div className="container-main max-w-4xl">
          <div className="wah-accent-rule mb-5 w-12" />
          <h1 className="text-3xl font-bold tracking-tight text-[#121213] md:text-4xl">
            {spec.pages_meta.services.h1}
          </h1>
          <p className="mt-4 text-[15px] leading-[1.85] text-[var(--color-text-muted)] md:text-base">
            株式会社WorkAsHobbyは、中堅・中小企業向けの法人AI業務実装支援を主軸に、AIエージェント・業務自動化システム構築、AI社内定着・実務スキル内製化支援の3つのAI専門サービスを展開しています。
          </p>
        </div>
      </section>

      <section className="section-pad bg-[var(--color-surface-tint)]">
        <div className="container-main grid gap-6 lg:grid-cols-3">
          {spec.services.map((service) => (
            <div
              key={service.slug}
              className="flex flex-col justify-between rounded-2xl border border-[var(--color-border-subtle)] bg-white p-7"
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#121213] text-white">
                    <SpecIcon name={service.icon_name} className="h-5 w-5" />
                  </span>
                  <span className="rounded-full bg-[var(--color-surface-tint)] px-3 py-1 text-xs font-semibold text-[#121213]">
                    {service.audience}
                  </span>
                </div>
                <h2 className="mt-4 text-xl font-bold text-[#121213]">
                  {service.name}
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-[var(--color-text-muted)]">
                  {service.short_summary}
                </p>
                <p className="mt-4 rounded-xl bg-[var(--color-surface-tint)] px-4 py-3 text-xs font-semibold text-[#121213]">
                  料金目安：{service.pricing_guide.display_text}
                </p>
              </div>
              <div className="mt-6">
                <Link
                  href={service.url_path}
                  className="inline-flex items-center gap-1.5 text-sm font-bold text-[var(--color-contrast-cta)] hover:underline"
                >
                  <span>サービス詳細・進め方を見る</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="section-pad bg-white">
        <div className="container-main space-y-14">
          <PricingCard id="pricing" />

          <div>
            <h2 className="text-2xl font-bold tracking-tight text-[#121213]">
              サービス・料金に関するよくあるご質問
            </h2>
            <div className="mt-6">
              <FaqAccordion items={faqs} />
            </div>
          </div>
        </div>
      </section>

      <CtaBand />
    </SiteShell>
  );
}
