import Link from "next/link";
import { DraftMark } from "@/components/draft-mark";
import { ArrowRight, Check, FileText } from "lucide-react";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { ComparisonTable } from "@/components/comparison-table";
import { ConsultationTakeawaysStrip } from "@/components/consultation-takeaways-strip";
import { AskAiSection } from "@/components/ask-ai-section";
import { CtaBand } from "@/components/cta-band";
import { FaqAccordion } from "@/components/faq-accordion";
import { PricingCard } from "@/components/pricing-card";
import { PromisesGrid } from "@/components/promises-grid";
import { SecurityGovernanceSection } from "@/components/security-governance-section";
import { SiteShell } from "@/components/site-shell";
import { getPublishedColumns } from "@/lib/columns";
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
  getServiceModelBySlug,
  getSiteSpec,
  type ServiceSpec,
} from "@/lib/site-spec";

interface ServiceLpViewProps {
  readonly service: ServiceSpec;
}

export function ServiceLpView({ service }: ServiceLpViewProps) {
  const spec = getSiteSpec();
  const isPrimaryService = spec.services[0]?.slug === service.slug;
  const pageFaqs = getFaqsForPage(`service:${service.slug}`);
  const relatedCases = service.related_case_slugs
    .map((slug) => getCaseBySlug(slug))
    .filter((c): c is NonNullable<typeof c> => Boolean(c));
  const relatedModels =
    relatedCases.length === 0
      ? service.related_case_slugs
          .map((slug) => getServiceModelBySlug(slug))
          .filter((m): m is NonNullable<typeof m> => Boolean(m))
      : [];
  const relatedColumns = getPublishedColumns().filter(
    (a) =>
      (service.related_column_slugs ?? []).includes(a.slug) ||
      a.related_service_slugs.includes(service.slug),
  );
  const hasHeroAsset = Boolean(service.hero_asset && service.hero_asset.trim());

  const breadcrumbs = [
    { name: "ホーム", path: "/" },
    { name: "サービス一覧", path: "/service/" },
    { name: service.name, path: service.url_path },
  ] as const;

  const jsonLd = [
    organizationJsonLd(),
    serviceJsonLd(service),
    breadcrumbJsonLd(breadcrumbs),
    ...(pageFaqs.length > 0 ? [faqPageJsonLd(pageFaqs)] : []),
  ];

  return (
    <SiteShell jsonLd={jsonLd}>
      <Breadcrumbs entries={breadcrumbs} />

      {/* FV (#FFFFFF) */}
      <section className="bg-[var(--color-surface-light)] py-12 md:py-20">
        <div
          className={
            hasHeroAsset
              ? "container-main grid items-center gap-10 lg:grid-cols-12"
              : "container-main max-w-4xl"
          }
        >
          <div className={hasHeroAsset ? "lg:col-span-7" : ""}>
            <span className="inline-block rounded-full bg-[var(--color-surface-tint)] px-3.5 py-1 text-xs font-bold text-[var(--color-primary)]">
              {service.audience}
            </span>
            <h1 className="mt-4 text-2xl font-bold leading-snug tracking-tight text-[var(--color-primary)] sm:text-4xl">
              {service.seo_meta.h1}
              {service.draft ? <DraftMark /> : null}
            </h1>
            <p className="mt-4 text-[15px] leading-[1.85] text-[var(--color-text-muted)] md:text-base">
              {service.lead}
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <Link
                href={spec.forms.customer_contact.url}
                className="btn-cta-primary w-full sm:w-auto"
              >
                <span>無料相談を申し込む</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </Link>
              {spec.forms.document_download.enabled ? (
                <Link
                  href={spec.forms.document_download.url}
                  className="btn-cta-secondary w-full sm:w-auto"
                >
                  <FileText className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>サービス資料を見る</span>
                </Link>
              ) : null}
            </div>
          </div>

          {hasHeroAsset && service.hero_asset ? (
            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-2xl border border-[var(--color-border-subtle)] bg-[var(--color-surface-tint)]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={assetUrl(service.hero_asset)}
                  alt={service.hero_alt ?? service.name}
                  width={800}
                  height={500}
                  className="aspect-[16/10] w-full object-cover"
                />
              </div>
            </div>
          ) : null}
        </div>
      </section>

      {/* Pains (surface-tint) */}
      <section className="section-pad bg-[var(--color-surface-tint)]">
        <div className="container-main grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 className="text-2xl font-bold tracking-tight text-[var(--color-primary)]">
              このような課題をお持ちではありませんか？
            </h2>
          </div>
          <div className="lg:col-span-8">
            <ul className="divide-y divide-[var(--color-border-subtle)] border-y border-[var(--color-border-subtle)]">
              {service.pains.map((pain) => (
                <li
                  key={pain}
                  className="flex items-start gap-3 py-4 text-[15px] font-medium text-[var(--color-text-primary)]"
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

      {/* Process Steps & Deliverables (surface-light) */}
      <section className="section-pad bg-[var(--color-surface-light)]">
        <div className="container-main space-y-14">
          <div>
            <div className="brand-accent-rule mb-4 w-12" />
            <h2 className="text-2xl font-bold tracking-tight text-[var(--color-primary)] md:text-3xl">
              進め方（{service.process_steps.length}ステップ）
            </h2>
            <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              {service.process_steps.map((step, idx) => (
                <div
                  key={step.step}
                  className="rounded-2xl border border-[var(--color-border-subtle)] bg-[var(--color-surface-tint)]/60 p-5"
                >
                  <span className="font-num text-xl font-bold text-[var(--color-contrast-cta)]">
                    STEP {step.step}
                  </span>
                  <h3 className="mt-2 text-base font-bold text-[var(--color-primary)]">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--color-text-muted)]">
                    {step.description}
                  </p>
                  {idx === 0 ? (
                    <div className="mt-3">
                      <Link
                        href={spec.forms.customer_contact.url}
                        className="inline-text-link text-xs"
                      >
                        無料相談フォームから申し込む
                      </Link>
                    </div>
                  ) : null}
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-[var(--color-border-subtle)] bg-white p-6 sm:p-8">
            <h2 className="text-xl font-bold text-[var(--color-primary)]">
              主な納品物・整備資産
            </h2>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {service.deliverables.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--color-text-primary)]"
                >
                  <Check
                    className="mt-1 h-4 w-4 shrink-0 text-[var(--color-accent)]"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <CtaBand />

      {/* Pricing, Fit/Non-Fit & Comparison (surface-tint) */}
      <section className="section-pad bg-[var(--color-surface-tint)]">
        <div className="container-main space-y-12">
          {isPrimaryService ? (
            <PricingCard id="pricing" />
          ) : (
            <div
              id="pricing"
              className="rounded-2xl border border-[var(--color-border-subtle)] bg-white p-6 sm:p-8"
            >
              <span className="inline-block rounded-full bg-[var(--color-primary)] px-3 py-1 text-xs font-semibold text-white">
                料金・契約条件の目安
              </span>
              <p className="mt-3 text-xl font-bold text-[var(--color-primary)]">
                {service.pricing_guide.display_text}
              </p>
              <p className="mt-2 text-sm text-[var(--color-text-muted)]">
                {service.pricing_guide.contract_term_note}
              </p>
              {service.pricing_guide.initial_fee_note ? (
                <p className="mt-1 text-xs text-[var(--color-text-muted)]">
                  {service.pricing_guide.initial_fee_note}
                </p>
              ) : null}
            </div>
          )}

          <PromisesGrid
            canDoTitle="向いている企業・ご相談ケース"
            cannotDoTitle="向いていないケース"
            canDoItems={service.fit_companies}
            cannotDoItems={service.non_fit_companies}
          />

          {isPrimaryService ? <ComparisonTable /> : null}
          {isPrimaryService ? <SecurityGovernanceSection embedded /> : null}
        </div>
      </section>

      {/* Related Cases, LPs, Columns, Takeaways & FAQs (surface-light) */}
      <section className="section-pad bg-[var(--color-surface-light)]">
        <div className="container-main space-y-14">
          <ConsultationTakeawaysStrip />
          {relatedCases.length > 0 ? (
            <div>
              <h2 className="text-2xl font-bold tracking-tight text-[var(--color-primary)]">
                関連する導入事例
              </h2>
              <div className="mt-6 grid gap-5 md:grid-cols-2">
                {relatedCases.map((item) => (
                  <Link
                    key={item.slug}
                    href={`/case/${item.slug}/`}
                    className="group rounded-2xl border border-[var(--color-border-subtle)] bg-[var(--color-surface-tint)]/60 p-6 transition-colors hover:border-[var(--color-primary)]/40 hover:bg-white"
                  >
                    <span className="text-xs font-bold text-[var(--color-contrast-cta)]">
                      {item.industry}
                    </span>
                    <h3 className="mt-2 text-base font-bold text-[var(--color-primary)] group-hover:text-[var(--color-contrast-cta)]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm text-[var(--color-text-muted)]">
                      {item.result_summary}
                    </p>
                  </Link>
                ))}
              </div>
            </div>
          ) : relatedModels.length > 0 ? (
            <div>
              <h2 className="text-2xl font-bold tracking-tight text-[var(--color-primary)]">
                関連する支援モデル・対応業務例
              </h2>
              <div className="mt-6 grid gap-5 md:grid-cols-2">
                {relatedModels.map((model) => (
                  <Link
                    key={model.slug}
                    href={`/case/${model.slug}/`}
                    className="group rounded-2xl border border-[var(--color-border-subtle)] bg-[var(--color-surface-tint)]/60 p-6 transition-colors hover:border-[var(--color-primary)]/40 hover:bg-white"
                  >
                    <span className="text-xs font-bold text-[var(--color-contrast-cta)]">
                      {model.category}
                    </span>
                    <h3 className="mt-2 text-base font-bold text-[var(--color-primary)] group-hover:text-[var(--color-contrast-cta)]">
                      {model.title}
                    </h3>
                    <p className="mt-2 text-sm text-[var(--color-text-muted)]">
                      {model.expected_scope}
                    </p>
                  </Link>
                ))}
              </div>
            </div>
          ) : null}

          {spec.industry_lps.length > 0 || spec.area_lps.length > 0 ? (
            <div className="grid gap-5 md:grid-cols-2">
              {spec.industry_lps.slice(0, 1).map((lp) => (
                <Link
                  key={lp.slug}
                  href={lp.url_path}
                  className="rounded-2xl border border-[var(--color-border-subtle)] bg-[var(--color-surface-tint)] p-5 transition-colors hover:border-[var(--color-primary)]/40"
                >
                  <p className="text-xs font-bold text-[var(--color-contrast-cta)]">
                    業種別支援
                  </p>
                  <p className="mt-1 text-base font-bold text-[var(--color-primary)]">
                    {lp.industry_name}
                  </p>
                </Link>
              ))}
              {spec.area_lps.slice(0, 1).map((lp) => (
                <Link
                  key={lp.slug}
                  href={lp.url_path}
                  className="rounded-2xl border border-[var(--color-border-subtle)] bg-[var(--color-surface-tint)] p-5 transition-colors hover:border-[var(--color-primary)]/40"
                >
                  <p className="text-xs font-bold text-[var(--color-accent)]">
                    エリア別支援
                  </p>
                  <p className="mt-1 text-base font-bold text-[var(--color-primary)]">
                    {lp.area_name}
                  </p>
                </Link>
              ))}
            </div>
          ) : null}

          {relatedColumns.length > 0 ? (
            <div>
              <h2 className="text-xl font-bold text-[var(--color-primary)]">関連コラム</h2>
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
              <h2 className="text-2xl font-bold tracking-tight text-[var(--color-primary)]">
                よくあるご質問
              </h2>
              <div className="mt-5">
                <FaqAccordion items={pageFaqs} />
              </div>
            </div>
          ) : null}
        </div>
      </section>

      <AskAiSection />

      <CtaBand />
    </SiteShell>
  );
}
