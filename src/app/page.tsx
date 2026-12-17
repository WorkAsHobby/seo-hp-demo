import Link from "next/link";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Calendar,
  Check,
  FileText,
  MapPin,
  Briefcase,
} from "lucide-react";
import { ComparisonTable } from "@/components/comparison-table";
import { CtaBand } from "@/components/cta-band";
import { FaqAccordion } from "@/components/faq-accordion";
import { SpecIcon } from "@/components/icon-map";
import { PricingCard } from "@/components/pricing-card";
import { PromisesGrid } from "@/components/promises-grid";
import { SiteShell } from "@/components/site-shell";
import {
  faqPageJsonLd,
  organizationJsonLd,
  serviceJsonLd,
  webSiteJsonLd,
} from "@/lib/json-ld";
import { buildPageMetadata } from "@/lib/metadata";
import { assetUrl, getFaqsForPage, getSiteSpec } from "@/lib/site-spec";

export function generateMetadata() {
  const spec = getSiteSpec();
  return buildPageMetadata(spec.seo_aio.top_seo_meta, "/");
}

export default function HomePage() {
  const spec = getSiteSpec();
  const topFaqs = getFaqsForPage("top");
  const aiService = spec.services[0];
  const rep = spec.company_profile.representative;

  const jsonLd = [
    organizationJsonLd(),
    webSiteJsonLd(),
    serviceJsonLd(aiService),
    faqPageJsonLd(topFaqs),
  ];

  return (
    <SiteShell jsonLd={jsonLd}>
      {/* S1: FV (#FFFFFF) */}
      <section className="bg-[var(--color-surface-light)] pb-14 pt-8 md:pb-24 md:pt-20 lg:flex lg:min-h-[calc(100vh-73px)] lg:items-center lg:py-16">
        <div className="container-main">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-7">
              <p className="inline-flex items-center rounded-full border border-[var(--color-border-subtle)] bg-[var(--color-surface-tint)] px-3.5 py-1.5 text-xs font-semibold text-[#121213]">
                {spec.hero_fv.target_label}
              </p>

              <h1 className="mt-5 text-[28px] font-bold leading-[1.25] tracking-tight text-[#121213] sm:text-4xl lg:text-[46px] lg:leading-[1.18]">
                {spec.hero_fv.headline}
              </h1>

              <p className="mt-4 max-w-[36rem] text-[15px] leading-[1.85] text-[var(--color-text-muted)] md:text-base">
                {spec.hero_fv.subcopy}
              </p>

              <div className="mt-6 grid grid-cols-3 gap-2.5 sm:gap-3.5">
                {spec.hero_fv.proof_badges.map((badge) => (
                  <div
                    key={badge.label}
                    className="rounded-xl border border-[var(--color-border-subtle)] bg-[var(--color-surface-tint)]/75 px-3 py-3 sm:px-4"
                  >
                    <p className="text-[11px] font-medium text-[var(--color-text-muted)]">
                      {badge.label}
                    </p>
                    <p className="font-num mt-1 text-base font-bold leading-tight text-[#121213] sm:text-xl">
                      {badge.value}
                    </p>
                    {badge.note ? (
                      <p className="mt-0.5 text-[11px] text-[var(--color-text-muted)]">
                        {badge.note}
                      </p>
                    ) : null}
                  </div>
                ))}
              </div>

              <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-start">
                <div className="flex flex-col">
                  <Link
                    href={spec.hero_fv.primary_cta.url}
                    className="btn-cta-primary w-full sm:w-auto sm:min-w-[240px]"
                  >
                    <span>{spec.hero_fv.primary_cta.label}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  {spec.hero_fv.primary_cta.microcopy ? (
                    <span className="mt-1.5 text-center text-xs text-[var(--color-text-muted)] sm:text-left">
                      {spec.hero_fv.primary_cta.microcopy}
                    </span>
                  ) : null}
                </div>

                <div className="flex flex-col">
                  <Link
                    href={spec.hero_fv.secondary_cta.url}
                    className="btn-cta-secondary w-full sm:w-auto sm:min-w-[220px]"
                  >
                    <FileText className="h-4 w-4" aria-hidden="true" />
                    <span>{spec.hero_fv.secondary_cta.label}</span>
                  </Link>
                  {spec.hero_fv.secondary_cta.microcopy ? (
                    <span className="mt-1.5 text-center text-xs text-[var(--color-text-muted)] sm:text-left">
                      {spec.hero_fv.secondary_cta.microcopy}
                    </span>
                  ) : null}
                </div>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-2xl border border-[var(--color-border-subtle)] bg-[var(--color-surface-tint)] shadow-[0_20px_50px_rgba(18,18,19,0.08)]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={assetUrl(spec.hero_fv.visual.asset_path)}
                  alt={spec.hero_fv.visual.alt}
                  width={960}
                  height={640}
                  className="aspect-[4/3] w-full object-cover lg:aspect-[5/4]"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* S2: Pain Points & 3-Challenge Shortcuts (#F5F6F8) */}
      <section className="section-pad bg-[var(--color-surface-tint)]">
        <div className="container-main">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5">
              <h2 className="text-2xl font-bold leading-snug tracking-tight text-[#121213] md:text-[32px]">
                {spec.pain_points.heading}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[var(--color-text-muted)]">
                ツール契約や研修だけでは現場の作業手順は変わりません。よくご相談いただく課題から、具体的な支援ページへ進めます。
              </p>
            </div>

            <div className="lg:col-span-7">
              <ul className="divide-y divide-[var(--color-border-subtle)] border-y border-[var(--color-border-subtle)]">
                {spec.pain_points.items.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3.5 py-4 text-[15px] font-medium leading-relaxed text-[#121213]"
                  >
                    <span className="mt-1 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#121213] text-white">
                      <Check className="h-3 w-3" aria-hidden="true" />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {spec.pain_points.shortcut_cards.map((card) => (
              <Link
                key={card.target_url}
                href={card.target_url}
                className="group flex flex-col justify-between rounded-2xl border border-[var(--color-border-subtle)] bg-white p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#121213]/35 hover:shadow-[0_10px_28px_rgba(18,18,19,0.06)]"
              >
                <div>
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--color-surface-tint)] text-[#121213] transition-colors group-hover:bg-[#121213] group-hover:text-white">
                    <SpecIcon name={card.icon_name} className="h-5 w-5" />
                  </span>
                  <h3 className="mt-4 text-base font-bold text-[#121213]">
                    {card.label}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--color-text-muted)]">
                    {card.summary}
                  </p>
                </div>
                <span className="mt-5 inline-flex items-center gap-1 text-xs font-bold text-[var(--color-contrast-cta)]">
                  <span>詳細を見る</span>
                  <ArrowRight
                    className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* S3: ABOUT & Representative (#FFFFFF) */}
      <section className="section-pad bg-[var(--color-surface-light)]">
        <div className="container-main">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-7">
              <div className="wah-accent-rule mb-5 w-12" />
              <h2 className="text-2xl font-bold leading-snug tracking-tight text-[#121213] md:text-[32px]">
                {spec.company_profile.about_section.heading}
              </h2>
              <div className="mt-6 space-y-4 text-[15px] leading-[1.9] text-[#121213]/90">
                {spec.company_profile.about_section.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
              <div className="mt-7">
                <Link
                  href={spec.company_profile.about_section.cta_url}
                  className="inline-text-link inline-flex items-center gap-1.5 text-sm"
                >
                  <span>{spec.company_profile.about_section.cta_label}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-[var(--color-border-subtle)] bg-[var(--color-surface-tint)] p-6 sm:p-7">
                <div className="flex flex-col items-start gap-5 sm:flex-row sm:items-center">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={assetUrl(rep.photo_asset)}
                    alt={`${rep.title} ${rep.name}`}
                    width={160}
                    height={160}
                    className="h-28 w-28 shrink-0 rounded-2xl object-cover shadow-sm sm:h-32 sm:w-32"
                  />
                  <div>
                    <p className="text-xs font-semibold text-[var(--color-text-muted)]">
                      {spec.company_profile.legal_name}
                    </p>
                    <p className="mt-1 text-lg font-bold text-[#121213]">
                      {rep.title} {rep.name}
                    </p>
                    <p className="font-num text-xs text-[var(--color-text-muted)]">
                      {rep.english_name}
                    </p>
                  </div>
                </div>
                <p className="mt-5 border-t border-[var(--color-border-subtle)] pt-4 text-sm leading-[1.85] text-[#121213]/85">
                  「{rep.message_summary}」
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* S4: Quantitative Impact & Before/After (#121213 DARK) */}
      <section className="section-pad bg-[var(--color-surface-dark)] text-white">
        <div className="container-main">
          <div className="max-w-2xl">
            <h2 className="text-2xl font-bold leading-snug tracking-tight text-white md:text-[32px]">
              {spec.metrics_before_after.section_heading}
            </h2>
          </div>

          <div className="mt-8 grid grid-cols-2 divide-y divide-white/10 rounded-2xl border border-white/12 bg-white/[0.03] md:grid-cols-4 md:divide-x md:divide-y-0">
            {spec.metrics_before_after.company_metrics_4up.map((metric) => (
              <div key={metric.label} className="p-5 sm:p-6">
                <p className="text-xs font-medium text-white/65">
                  {metric.label}
                </p>
                <p className="mt-2 flex items-baseline gap-1">
                  <span className="font-num text-3xl font-bold tracking-tight text-white sm:text-4xl">
                    {metric.value}
                  </span>
                  <span className="text-sm font-semibold text-[var(--color-brand-coral)]">
                    {metric.unit}
                  </span>
                </p>
              </div>
            ))}
          </div>

          <div className="mt-8 grid gap-5 lg:grid-cols-3">
            {spec.metrics_before_after.before_after_cards.map((card) => (
              <Link
                key={card.case_slug}
                href={`/cases/${card.case_slug}/`}
                className="group flex flex-col justify-between rounded-2xl border border-white/12 bg-[#1A1B1F] p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--color-brand-coral)]/60"
              >
                <div>
                  <span className="inline-block rounded-full bg-[var(--color-brand-coral)]/15 px-3 py-1 text-xs font-semibold text-[var(--color-brand-coral)]">
                    {card.industry}
                  </span>

                  <div className="mt-5 rounded-xl bg-white/[0.04] p-4">
                    <p className="text-[11px] font-semibold text-white/55">
                      Before｜{card.before_label}
                    </p>
                    <p className="mt-1 text-sm font-medium text-white/80">
                      {card.before_value}
                    </p>
                  </div>

                  <div className="my-3 flex items-center gap-2.5 px-1">
                    <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[var(--color-accent)]/20 text-[var(--color-accent)]">
                      <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                    <p className="text-xs leading-snug text-white/75">
                      {card.period_and_action}
                    </p>
                  </div>

                  <div className="rounded-xl border border-[var(--color-brand-coral)]/35 bg-[var(--color-brand-coral)]/10 p-4">
                    <p className="text-[11px] font-semibold text-[var(--color-brand-coral)]">
                      After｜{card.after_label}
                    </p>
                    <p className="mt-1 text-base font-bold text-white">
                      {card.after_value}
                    </p>
                  </div>
                </div>

                <div className="mt-5 border-t border-white/10 pt-4">
                  <p className="text-xs text-white/70">{card.highlight_tag}</p>
                  <span className="mt-2.5 inline-flex items-center gap-1 text-xs font-bold text-[var(--color-brand-coral)]">
                    <span>支援モデル詳細を見る</span>
                    <ArrowRight
                      className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </span>
                </div>
              </Link>
            ))}
          </div>

          <p className="mt-5 text-xs leading-relaxed text-white/55">
            {spec.metrics_before_after.footnote}
          </p>
        </div>
      </section>

      {/* S5: Why WorkAsHobby — Zigzag + Comparison Table + Promises (#FFFFFF) */}
      <section className="section-pad bg-[var(--color-surface-light)]">
        <div className="container-main">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <div className="wah-accent-rule mb-4 w-12" />
              <h2 className="text-2xl font-bold tracking-tight text-[#121213] md:text-[32px]">
                {spec.reasons.heading}
              </h2>
            </div>
            <Link href="/why-wah/" className="inline-text-link text-sm">
              選ばれる理由を詳しく見る
            </Link>
          </div>

          <div className="mt-12 space-y-14 md:space-y-20">
            {spec.reasons.zigzag_items.map((item, idx) => {
              const reversed = idx % 2 === 1;
              return (
                <div
                  key={item.number}
                  className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12"
                >
                  <div
                    className={`lg:col-span-6 ${reversed ? "lg:order-2" : "lg:order-1"}`}
                  >
                    <span className="font-num text-4xl font-bold leading-none text-[var(--color-brand-coral)] sm:text-5xl">
                      {item.number}
                    </span>
                    <h3 className="mt-3 text-xl font-bold leading-snug text-[#121213] sm:text-2xl">
                      {item.title}
                    </h3>
                    <p className="mt-3 text-base font-semibold leading-relaxed text-[#121213]/90">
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
                        src={assetUrl(item.visual_asset)}
                        alt={item.visual_alt}
                        width={800}
                        height={500}
                        className="aspect-[16/10] w-full object-cover transition-transform duration-300 hover:scale-[1.02]"
                      />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-16 pt-12 border-t border-[var(--color-border-subtle)]">
            <ComparisonTable />
          </div>

          <div className="mt-12">
            <PromisesGrid
              canDoItems={spec.reasons.promises_can_do}
              cannotDoItems={spec.reasons.promises_cannot_do}
            />
          </div>
        </div>
      </section>

      {/* S6: Support Process 6-Icon Grid + 4 Services (#F5F6F8) */}
      <section className="section-pad bg-[var(--color-surface-tint)]">
        <div className="container-main">
          <div className="max-w-2xl">
            <h2 className="text-2xl font-bold tracking-tight text-[#121213] md:text-[32px]">
              {spec.top_process_grid.heading}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[var(--color-text-muted)] md:text-base">
              {spec.top_process_grid.lead}
            </p>
          </div>

          <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {spec.top_process_grid.steps.map((step) => (
              <div
                key={step.number}
                className="rounded-2xl border border-[var(--color-border-subtle)] bg-white p-6"
              >
                <div className="flex items-center justify-between">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#121213] text-white">
                    <SpecIcon name={step.icon_name} className="h-5 w-5" />
                  </span>
                  <span className="font-num text-sm font-bold text-[var(--color-text-muted)]">
                    STEP {step.number}
                  </span>
                </div>
                <h3 className="mt-4 text-base font-bold text-[#121213]">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--color-text-muted)]">
                  {step.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-16 border-t border-[var(--color-border-subtle)] pt-12">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <h2 className="text-2xl font-bold tracking-tight text-[#121213] md:text-[30px]">
                  4つの支援事業
                </h2>
                <p className="mt-2 text-sm text-[var(--color-text-muted)]">
                  主事業のAI業務実装支援を軸に、営業組織づくり・副業人材活用まで連動して支援します。
                </p>
              </div>
              <Link href="/services/" className="inline-text-link text-sm">
                サービス一覧・標準料金へ
              </Link>
            </div>

            <div className="mt-7 grid gap-5 md:grid-cols-2">
              {spec.services.map((service) => (
                <Link
                  key={service.slug}
                  href={service.url_path}
                  className="group flex flex-col justify-between rounded-2xl border border-[var(--color-border-subtle)] bg-white p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#121213]/35 hover:shadow-[0_10px_28px_rgba(18,18,19,0.06)]"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="rounded-full bg-[var(--color-surface-tint)] px-3 py-1 text-xs font-semibold text-[#121213]">
                        {service.audience}
                      </span>
                      <span className="font-num text-sm font-bold text-[var(--color-text-muted)]">
                        {service.number}
                      </span>
                    </div>
                    <h3 className="mt-3.5 text-lg font-bold text-[#121213] group-hover:text-[var(--color-contrast-cta)]">
                      {service.name}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--color-text-muted)]">
                      {service.short_summary}
                    </p>
                  </div>
                  <div className="mt-5 flex items-center justify-between gap-3 border-t border-[var(--color-border-subtle)] pt-4 text-xs">
                    <span className="font-semibold text-[#121213]">
                      {service.pricing_guide.display_text}
                    </span>
                    <span className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap font-bold text-[var(--color-contrast-cta)]">
                      <span>詳しく見る</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* S7: Mid-Page Full-Width Dark CTA Band (#121213 DARK) */}
      <CtaBand />

      {/* S8: Case Studies & Industry/Area Solutions (#FFFFFF) */}
      <section className="section-pad bg-[var(--color-surface-light)]">
        <div className="container-main">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <div className="wah-accent-rule mb-4 w-12" />
              <h2 className="text-2xl font-bold tracking-tight text-[#121213] md:text-[32px]">
                支援モデル・導入事例
              </h2>
              <p className="mt-2 text-sm text-[var(--color-text-muted)]">
                課題の整理から業務組み込み、納品する実務資産と確認指標まで個別ページで詳しく公開しています。
              </p>
            </div>
            <Link href="/cases/" className="inline-text-link text-sm">
              支援モデル一覧を見る
            </Link>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {spec.cases.map((item) => (
              <Link
                key={item.slug}
                href={`/cases/${item.slug}/`}
                className="group flex flex-col overflow-hidden rounded-2xl border border-[var(--color-border-subtle)] bg-white transition-all duration-200 hover:-translate-y-0.5 hover:border-[#121213]/35 hover:shadow-[0_12px_32px_rgba(18,18,19,0.06)]"
              >
                <div className="overflow-hidden bg-[var(--color-surface-tint)]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={assetUrl(item.thumbnail_asset)}
                    alt={item.title}
                    width={640}
                    height={380}
                    className="aspect-[16/10] w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <span className="inline-block rounded-full bg-[var(--color-surface-tint)] px-2.5 py-0.5 text-xs font-semibold text-[#121213]">
                      {item.industry}
                    </span>
                    <h3 className="mt-3 text-base font-bold leading-snug text-[#121213] group-hover:text-[var(--color-contrast-cta)]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-[var(--color-text-muted)]">
                      {item.client_display}
                    </p>
                  </div>
                  <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-[var(--color-contrast-cta)]">
                    <span>詳細・確認指標を見る</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            ))}
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {spec.industry_lps.map((lp) => (
              <Link
                key={lp.slug}
                href={lp.url_path}
                className="group flex items-start justify-between gap-4 rounded-2xl border border-[var(--color-border-subtle)] bg-[var(--color-surface-tint)] p-6 transition-colors hover:border-[#121213]/40 hover:bg-white"
              >
                <div>
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[var(--color-contrast-cta)]">
                    <Briefcase className="h-3.5 w-3.5" aria-hidden="true" />
                    テーマ別支援
                  </span>
                  <h3 className="mt-2 text-lg font-bold text-[#121213]">
                    {lp.industry_name}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[var(--color-text-muted)]">
                    {lp.lead}
                  </p>
                </div>
                <ArrowUpRight
                  className="mt-1 h-5 w-5 shrink-0 text-[#121213] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>
            ))}

            {spec.area_lps.map((lp) => (
              <Link
                key={lp.slug}
                href={lp.url_path}
                className="group flex items-start justify-between gap-4 rounded-2xl border border-[var(--color-border-subtle)] bg-[var(--color-surface-tint)] p-6 transition-colors hover:border-[#121213]/40 hover:bg-white"
              >
                <div>
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0d7596]">
                    <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                    エリア別支援
                  </span>
                  <h3 className="mt-2 text-lg font-bold text-[#121213]">
                    {lp.area_name}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[var(--color-text-muted)]">
                    {lp.lead}
                  </p>
                </div>
                <ArrowUpRight
                  className="mt-1 h-5 w-5 shrink-0 text-[#121213] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* S9: Flow + Standard Pricing + Real-Negotiation FAQ (#F5F6F8) */}
      <section className="section-pad bg-[var(--color-surface-tint)]">
        <div className="container-main space-y-16">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-[#121213] md:text-[32px]">
              {spec.flow.heading}
            </h2>
            <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
              {spec.flow.steps.map((step) => (
                <div
                  key={step.step_number}
                  className="flex flex-col rounded-2xl border border-[var(--color-border-subtle)] bg-white p-6"
                >
                  <span className="font-num text-2xl font-bold text-[var(--color-brand-coral)]">
                    {step.step_number}
                  </span>
                  <h3 className="mt-2.5 text-base font-bold text-[#121213]">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--color-text-muted)]">
                    {step.description}
                  </p>
                  {step.inline_link_text && step.inline_link_url ? (
                    <div className="mt-4 pt-2">
                      <Link
                        href={step.inline_link_url}
                        className="inline-text-link text-sm"
                      >
                        {step.inline_link_text}
                      </Link>
                    </div>
                  ) : null}
                </div>
              ))}
            </div>
          </div>

          <PricingCard id="pricing" />

          <div>
            <h2 className="text-2xl font-bold tracking-tight text-[#121213] md:text-[30px]">
              よくあるご質問
            </h2>
            <p className="mt-2 text-sm text-[var(--color-text-muted)]">
              初回商談でよくいただく料金・契約条件・社内工数・対応エリアのご質問をまとめました。
            </p>
            <div className="mt-6">
              <FaqAccordion items={topFaqs} />
            </div>
          </div>
        </div>
      </section>

      {/* S10: Latest Column (#FFFFFF) */}
      <section className="section-pad bg-[var(--color-surface-light)]">
        <div className="container-main">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <div className="wah-accent-rule mb-4 w-12" />
              <h2 className="text-2xl font-bold tracking-tight text-[#121213] md:text-[32px]">
                実務コラム
              </h2>
              <p className="mt-2 text-sm text-[var(--color-text-muted)]">
                法人AI導入の定着手順、支援会社の選び方、営業仕組み化の現場知見を発信しています。
              </p>
            </div>
            <Link href="/column/" className="inline-text-link text-sm">
              コラム一覧を見る
            </Link>
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {spec.column_config.articles_meta.map((article) => (
              <Link
                key={article.slug}
                href={`/column/${article.slug}/`}
                className="group flex flex-col justify-between rounded-2xl border border-[var(--color-border-subtle)] bg-white p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#121213]/35 hover:shadow-[0_10px_28px_rgba(18,18,19,0.06)]"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="rounded-full bg-[var(--color-surface-tint)] px-2.5 py-0.5 font-semibold text-[#121213]">
                      {article.category}
                    </span>
                    <span className="inline-flex items-center gap-1 text-[var(--color-text-muted)]">
                      <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                      <time dateTime={article.published_at}>
                        {article.published_at}
                      </time>
                    </span>
                  </div>
                  <h3 className="mt-3.5 text-base font-bold leading-snug text-[#121213] group-hover:text-[var(--color-contrast-cta)]">
                    {article.title}
                  </h3>
                  <p className="mt-2.5 text-xs leading-relaxed text-[var(--color-text-muted)]">
                    {article.lead}
                  </p>
                </div>
                <span className="mt-5 inline-flex items-center gap-1 text-xs font-bold text-[var(--color-contrast-cta)]">
                  <span>記事を読む</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA Band (#121213 DARK) */}
      <CtaBand
        heading="貴社の現場に合う1業務の実装計画を、無料相談で整理しませんか"
        body="具体的な要件が固まっていなくても問題ありません。現在の業務資料と課題を伺い、着手順位・確認指標・標準条件をご案内します。"
      />
    </SiteShell>
  );
}
