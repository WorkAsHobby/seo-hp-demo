import Link from "next/link";
import { ArrowRight, Check, FileText } from "lucide-react";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { ComparisonTable } from "@/components/comparison-table";
import { ConsultationTakeawaysStrip } from "@/components/consultation-takeaways-strip";
import { CtaBand } from "@/components/cta-band";
import { FaqAccordion } from "@/components/faq-accordion";
import { PricingCard } from "@/components/pricing-card";
import { PromisesGrid } from "@/components/promises-grid";
import { SecurityGovernanceSection } from "@/components/security-governance-section";
import { SiteShell } from "@/components/site-shell";
import {
  breadcrumbJsonLd,
  faqPageJsonLd,
  organizationJsonLd,
  serviceJsonLd,
} from "@/lib/json-ld";
import {
  assetUrl,
  getCaseBySlug,
  getFaqsForPage,
  getSiteSpec,
  type ServiceSpec,
} from "@/lib/site-spec";

interface ServiceLpViewProps {
  readonly service: ServiceSpec;
}

export function ServiceLpView({ service }: ServiceLpViewProps) {
  const spec = getSiteSpec();
  const pageFaqs = getFaqsForPage(`service:${service.slug}`);
  const relatedCases = service.related_case_slugs
    .map((slug) => getCaseBySlug(slug))
    .filter((c): c is NonNullable<typeof c> => Boolean(c));
  const relatedColumns = spec.column_config.articles_meta.filter((a) =>
    service.related_column_slugs.includes(a.slug),
  );

  const breadcrumbs = [
    { name: "ホーム", path: "/" },
    { name: "サービス一覧", path: "/services/" },
    { name: service.name, path: service.url_path },
  ] as const;

  const jsonLd = [
    organizationJsonLd(),
    serviceJsonLd(service),
    breadcrumbJsonLd(breadcrumbs),
    ...(pageFaqs.length > 0 ? [faqPageJsonLd(pageFaqs)] : []),
  ];

  const heroImage =
    service.slug === "ai"
      ? "/images/wah/ai-human-review.webp"
      : service.slug === "ai-agent"
        ? "/images/wah/ai-context-hero.webp"
        : "/images/wah/working-together.webp";

  return (
    <SiteShell jsonLd={jsonLd}>
      <Breadcrumbs entries={breadcrumbs} />

      {/* FV (#FFFFFF) */}
      <section className="bg-white py-12 md:py-20">
        <div className="container-main grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <span className="inline-block rounded-full bg-[var(--color-surface-tint)] px-3.5 py-1 text-xs font-bold text-[#121213]">
              {service.audience}
            </span>
            <h1 className="mt-4 text-2xl font-bold leading-snug tracking-tight text-[#121213] sm:text-4xl">
              {service.seo_meta.h1}
            </h1>
            <p className="mt-4 text-[15px] leading-[1.85] text-[var(--color-text-muted)] md:text-base">
              {service.lead}
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <Link href="/contact/" className="btn-cta-primary w-full sm:w-auto">
                <span>無料相談を予約する</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link href="/document/" className="btn-cta-secondary w-full sm:w-auto">
                <FileText className="h-4 w-4" aria-hidden="true" />
                <span>サービス資料を見る</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-2xl border border-[var(--color-border-subtle)] bg-[var(--color-surface-tint)]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={assetUrl(heroImage)}
                alt={service.name}
                width={800}
                height={520}
                className="aspect-[16/10] w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Pains (#F5F6F8) */}
      <section className="section-pad bg-[var(--color-surface-tint)]">
        <div className="container-main grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 className="text-2xl font-bold tracking-tight text-[#121213]">
              こんな課題をお持ちではありませんか？
            </h2>
          </div>
          <div className="lg:col-span-8">
            <ul className="divide-y divide-[var(--color-border-subtle)] border-y border-[var(--color-border-subtle)]">
              {service.pains.map((pain) => (
                <li
                  key={pain}
                  className="flex items-start gap-3 py-4 text-[15px] font-medium text-[#121213]"
                >
                  <Check
                    className="mt-1 h-4 w-4 shrink-0 text-[var(--color-contrast-cta)]"
                    aria-hidden="true"
                  />
                  <span>{pain}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Deliverables & Steps (#FFFFFF) */}
      <section className="section-pad bg-white">
        <div className="container-main space-y-14">
          <div>
            <div className="wah-accent-rule mb-4 w-12" />
            <h2 className="text-2xl font-bold tracking-tight text-[#121213] md:text-3xl">
              主な支援内容と納品資産
            </h2>
            <div className="mt-7 grid gap-5 md:grid-cols-3">
              {service.deliverable_cards.map((card, idx) => (
                <div
                  key={card.title}
                  className="rounded-2xl border border-[var(--color-border-subtle)] bg-[var(--color-surface-tint)]/60 p-6"
                >
                  <span className="font-num text-sm font-bold text-[var(--color-brand-coral)]">
                    0{idx + 1}
                  </span>
                  <h3 className="mt-2 text-base font-bold text-[#121213]">
                    {card.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--color-text-muted)]">
                    {card.body}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h2 className="text-2xl font-bold tracking-tight text-[#121213]">
              進め方（4ステップ）
            </h2>
            <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              {service.process_steps.map((step, idx) => (
                <div
                  key={step.step}
                  className="rounded-2xl border border-[var(--color-border-subtle)] bg-white p-5"
                >
                  <span className="font-num text-xl font-bold text-[var(--color-brand-coral)]">
                    {step.step}
                  </span>
                  <h3 className="mt-2 text-base font-bold text-[#121213]">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--color-text-muted)]">
                    {step.description}
                  </p>
                  {idx === 0 ? (
                    <div className="mt-3">
                      <Link href="/contact/" className="inline-text-link text-xs">
                        無料相談フォームから申し込む
                      </Link>
                    </div>
                  ) : null}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Mid CTA (#121213) */}
      <CtaBand />

      {/* Fit / Non-Fit & Pricing & Comparison (#F5F6F8) */}
      <section className="section-pad bg-[var(--color-surface-tint)]">
        <div className="container-main space-y-12">
          {service.slug === "ai" ? (
            <PricingCard id="pricing" />
          ) : (
            <div
              id="pricing"
              className="rounded-2xl border border-[var(--color-border-subtle)] bg-white p-6 sm:p-8"
            >
              <span className="inline-block rounded-full bg-[#121213] px-3 py-1 text-xs font-semibold text-white">
                料金・契約条件の目安
              </span>
              <p className="mt-3 text-xl font-bold text-[#121213]">
                {service.pricing_guide.display_text}
              </p>
              <p className="mt-2 text-sm text-[var(--color-text-muted)]">
                {service.pricing_guide.contract_term_note}
              </p>
              <p className="mt-1 text-xs text-[var(--color-text-muted)]">
                {service.pricing_guide.initial_fee_note}
              </p>
            </div>
          )}

          <PromisesGrid
            canDoTitle="向いている企業・ご相談ケース"
            cannotDoTitle="向いていないケース"
            canDoItems={service.fit_companies}
            cannotDoItems={service.non_fit_companies}
          />

          {service.slug === "ai" ? <ComparisonTable /> : null}
          <SecurityGovernanceSection embedded />
        </div>
      </section>

      {/* Related Cases, Solutions, Takeaways & FAQs (#FFFFFF) */}
      <section className="section-pad bg-white">
        <div className="container-main space-y-14">
          <ConsultationTakeawaysStrip />
          {relatedCases.length > 0 ? (
            <div>
              <h2 className="text-2xl font-bold tracking-tight text-[#121213]">
                関連する支援モデル
              </h2>
              <div className="mt-6 grid gap-5 md:grid-cols-2">
                {relatedCases.map((item) => (
                  <Link
                    key={item.slug}
                    href={`/cases/${item.slug}/`}
                    className="group rounded-2xl border border-[var(--color-border-subtle)] bg-[var(--color-surface-tint)]/55 p-6 transition-colors hover:border-[#121213]/40 hover:bg-white"
                  >
                    <span className="text-xs font-bold text-[var(--color-contrast-cta)]">
                      {item.industry}
                    </span>
                    <h3 className="mt-2 text-base font-bold text-[#121213] group-hover:text-[var(--color-contrast-cta)]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm text-[var(--color-text-muted)]">
                      {item.result_summary}
                    </p>
                  </Link>
                ))}
              </div>
            </div>
          ) : null}

          <div className="grid gap-5 md:grid-cols-2">
            <Link
              href="/solutions/b2b-sales-ai/"
              className="rounded-2xl border border-[var(--color-border-subtle)] bg-[var(--color-surface-tint)] p-5 transition-colors hover:border-[#121213]/35"
            >
              <p className="text-xs font-bold text-[var(--color-contrast-cta)]">
                テーマ別支援
              </p>
              <p className="mt-1 text-base font-bold text-[#121213]">
                法人営業部門向けAI業務実装・商談準備自動化
              </p>
            </Link>
            <Link
              href="/solutions/tokyo-ai-consulting/"
              className="rounded-2xl border border-[var(--color-border-subtle)] bg-[var(--color-surface-tint)] p-5 transition-colors hover:border-[#121213]/35"
            >
              <p className="text-xs font-bold text-[#0d7596]">エリア別支援</p>
              <p className="mt-1 text-base font-bold text-[#121213]">
                東京・首都圏の中堅・中小企業向け法人AI業務実装支援
              </p>
            </Link>
          </div>

          {relatedColumns.length > 0 ? (
            <div>
              <h2 className="text-xl font-bold text-[#121213]">関連コラム</h2>
              <ul className="mt-4 divide-y divide-[var(--color-border-subtle)] border-y border-[var(--color-border-subtle)]">
                {relatedColumns.map((col) => (
                  <li key={col.slug} className="py-3.5">
                    <Link
                      href={`/column/${col.slug}/`}
                      className="inline-text-link text-sm"
                    >
                      {col.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}

          {pageFaqs.length > 0 ? (
            <div>
              <h2 className="text-2xl font-bold tracking-tight text-[#121213]">
                よくあるご質問
              </h2>
              <div className="mt-5">
                <FaqAccordion items={pageFaqs} />
              </div>
            </div>
          ) : null}
        </div>
      </section>

      <CtaBand />
    </SiteShell>
  );
}
