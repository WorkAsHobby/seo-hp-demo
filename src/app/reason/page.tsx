import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { AxesComparison } from "@/components/axes-comparison";
import { ComparisonTable } from "@/components/comparison-table";
import { DeliveredSection } from "@/components/delivered-section";
import { ConsultationTakeawaysStrip } from "@/components/consultation-takeaways-strip";
import { CtaBand } from "@/components/cta-band";
import { FaqAccordion } from "@/components/faq-accordion";
import { PromisesGrid } from "@/components/promises-grid";
import { SecurityGovernanceSection } from "@/components/security-governance-section";
import { SiteShell } from "@/components/site-shell";
import { SwitchingScenarios } from "@/components/switching-scenarios";
import {
  breadcrumbJsonLd,
  faqPageJsonLd,
  organizationJsonLd,
} from "@/lib/json-ld";
import { buildPageMetadata } from "@/lib/metadata";
import { assetUrl, getFaqsForPage, getSiteSpec } from "@/lib/site-spec";

export function generateMetadata() {
  const spec = getSiteSpec();
  return buildPageMetadata(spec.pages_meta.reason, "/reason/");
}

export default function ReasonPage() {
  const spec = getSiteSpec();
  const faqs = getFaqsForPage("reason");
  const rep = spec.company_profile.representative;
  const hasRepPhoto = Boolean(rep.photo_asset && rep.photo_asset.trim());
  const isMonoPortrait = rep.photo_treatment === "editorial_mono";
  const breadcrumbs = [
    { name: "ホーム", path: "/" },
    { name: "選ばれる理由・市場比較", path: "/reason/" },
  ] as const;

  const jsonLd = [
    organizationJsonLd(),
    breadcrumbJsonLd(breadcrumbs),
    ...(faqs.length > 0 ? [faqPageJsonLd(faqs)] : []),
  ];

  return (
    <SiteShell jsonLd={jsonLd}>
      <Breadcrumbs entries={breadcrumbs} />

      <section className="bg-[var(--color-surface-light)] py-12 md:py-20">
        <div className="container-main max-w-4xl">
          <div className="brand-accent-rule mb-5 w-12" />
          <h1 className="text-3xl font-bold tracking-tight text-[var(--color-primary)] md:text-4xl">
            {spec.pages_meta.reason.h1}
          </h1>
          <p className="mt-4 text-[15px] leading-[1.85] text-[var(--color-text-muted)] md:text-base">
            {spec.competitive_positioning.positioning_summary}
          </p>
        </div>
      </section>

      {/* Comparison Table & Promises */}
      <section className="section-pad bg-[var(--color-surface-tint)]">
        <div className="container-main space-y-12">
          <ComparisonTable />
          <AxesComparison />
          <DeliveredSection />
          <PromisesGrid
            canDoTitle={`${spec.company_profile.brand_name}がお約束できること`}
            cannotDoTitle="お約束できないこと・向いていないケース"
            canDoItems={spec.reasons.promises_can_do}
            cannotDoItems={spec.reasons.promises_cannot_do}
          />
        </div>
      </section>

      {/* Switching Scenarios & Security Governance */}
      <SwitchingScenarios surface="light" />
      <SecurityGovernanceSection surface="tint" />

      {/* Detailed Reasons (Zero-image safe) */}
      {spec.reasons.zigzag_items.length > 0 ? (
        <section className="section-pad bg-[var(--color-surface-light)]">
          <div className="container-main space-y-12">
            {spec.reasons.zigzag_items.map((item, idx) => {
              const reversed = idx % 2 === 1;
              const hasVisual = Boolean(item.visual_asset && item.visual_asset.trim());

              if (!hasVisual) {
                return (
                  <div
                    key={item.number}
                    className="grid gap-6 rounded-2xl border border-[var(--color-border-subtle)] bg-[var(--color-surface-tint)]/55 p-7 sm:p-9 lg:grid-cols-12 lg:items-start"
                  >
                    <div className="lg:col-span-4">
                      <span className="font-num text-3xl font-bold leading-none text-[var(--color-contrast-cta)] sm:text-4xl">
                        {item.number}
                      </span>
                      <h2 className="mt-3 text-xl font-bold leading-snug text-[var(--color-primary)]">
                        {item.title}
                      </h2>
                    </div>
                    <div className="lg:col-span-8">
                      <p className="text-base font-semibold leading-relaxed text-[var(--color-text-primary)]">
                        {item.lead}
                      </p>
                      <p className="mt-3 text-sm leading-[1.9] text-[var(--color-text-muted)] sm:text-[15px]">
                        {item.body}
                      </p>
                    </div>
                  </div>
                );
              }

              return (
                <div
                  key={item.number}
                  className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12"
                >
                  <div
                    className={`lg:col-span-6 ${reversed ? "lg:order-2" : "lg:order-1"}`}
                  >
                    <span className="font-num text-4xl font-bold leading-none text-[var(--color-contrast-cta)] sm:text-5xl">
                      {item.number}
                    </span>
                    <h2 className="mt-3 text-xl font-bold leading-snug text-[var(--color-primary)] sm:text-2xl">
                      {item.title}
                    </h2>
                    <p className="mt-3 text-base font-semibold leading-relaxed text-[var(--color-text-primary)]">
                      {item.lead}
                    </p>
                    <p className="mt-3 text-sm leading-[1.9] text-[var(--color-text-muted)] sm:text-[15px]">
                      {item.body}
                    </p>
                  </div>
                  <div
                    className={`lg:col-span-6 ${reversed ? "lg:order-1" : "lg:order-2"}`}
                  >
                    <div className="overflow-hidden rounded-2xl border border-[var(--color-border-subtle)] bg-[var(--color-surface-tint)]">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={assetUrl(item.visual_asset!)}
                        alt={item.visual_alt ?? item.title}
                        width={800}
                        height={500}
                        className="aspect-[16/10] w-full object-cover"
                      />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      ) : null}

      {/* Consultation Takeaways, Representative & FAQ */}
      <section className="section-pad bg-[var(--color-surface-tint)]">
        <div className="container-main space-y-12">
          <ConsultationTakeawaysStrip />

          <div className="grid items-center gap-8 rounded-2xl border border-[var(--color-border-subtle)] bg-white p-7 sm:p-10 lg:grid-cols-12">
            {hasRepPhoto && rep.photo_asset ? (
              <div className="lg:col-span-3">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={assetUrl(rep.photo_asset)}
                  alt={`${rep.title} ${rep.name}`}
                  width={200}
                  height={200}
                  className={`h-36 w-36 rounded-2xl object-cover object-top ${
                    isMonoPortrait ? "grayscale contrast-[1.06]" : ""
                  }`}
                />
              </div>
            ) : null}
            <div className={hasRepPhoto ? "lg:col-span-9" : "lg:col-span-12"}>
              <p className="text-xs font-bold text-[var(--color-contrast-cta)]">
                代表メッセージ
              </p>
              <h2 className="mt-1.5 text-xl font-bold text-[var(--color-primary)]">
                {rep.title} {rep.name}
              </h2>
              <p className="mt-3 text-sm leading-[1.9] text-[var(--color-text-muted)] sm:text-[15px]">
                {rep.message_summary}
              </p>
              <div className="mt-4">
                <Link
                  href="/company/"
                  className="inline-text-link inline-flex shrink-0 items-center gap-1 whitespace-nowrap text-sm"
                >
                  <span>代表経歴・会社概要を見る</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>

          {faqs.length > 0 ? (
            <div>
              <h2 className="text-2xl font-bold tracking-tight text-[var(--color-primary)]">
                比較検討時によくあるご質問
              </h2>
              <div className="mt-5">
                <FaqAccordion items={faqs} />
              </div>
            </div>
          ) : null}
        </div>
      </section>

      <CtaBand />
    </SiteShell>
  );
}
