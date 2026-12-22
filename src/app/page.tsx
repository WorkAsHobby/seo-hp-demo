import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Briefcase,
  Calendar,
  FileText,
  MapPin,
} from "lucide-react";
import { AskAiSection } from "@/components/ask-ai-section";
import { CtaBand } from "@/components/cta-band";
import { FaqAccordion } from "@/components/faq-accordion";
import { HeroUiMockup } from "@/components/hero-ui-mockup";
import { PricingCard } from "@/components/pricing-card";
import { SiteShell } from "@/components/site-shell";
import { SupportPillarsGrid } from "@/components/support-pillars-grid";
import { getPublishedColumns } from "@/lib/columns";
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
  const topFaqs = getFaqsForPage("top").slice(0, 4);
  const primaryService = spec.services[0];
  const rep = spec.company_profile.representative;
  const heroSurface: "dark" | "light" =
    spec.brand_tokens.hero_surface ??
    (spec.brand_tokens.theme_mode === "dark" ? "dark" : "light");
  const isDarkHero = heroSurface === "dark";

  const hasRepPhoto = Boolean(rep.photo_asset && rep.photo_asset.trim());
  const isMonoPortrait = rep.photo_treatment === "editorial_mono";
  const hasCases = spec.cases.length > 0;
  const serviceModels = spec.service_models ?? [];
  const hasModels = !hasCases && serviceModels.length > 0;
  const metrics4up = spec.metrics_before_after.company_metrics_4up ?? [];
  const articles = getPublishedColumns();

  const supportPillars =
    spec.reasons.support_pillars && spec.reasons.support_pillars.length > 0
      ? spec.reasons.support_pillars
      : spec.reasons.zigzag_items.map((item) => ({
          icon_name: "target",
          title: item.title,
          description: item.lead,
        }));

  const showSecondaryCta =
    spec.hero_fv.secondary_cta &&
    (spec.hero_fv.secondary_cta.url !== "/download/" ||
      spec.forms.document_download.enabled);

  const jsonLd = [
    organizationJsonLd(),
    webSiteJsonLd(),
    ...(primaryService ? [serviceJsonLd(primaryService)] : []),
    ...(topFaqs.length > 0 ? [faqPageJsonLd(topFaqs)] : []),
  ];

  return (
    <SiteShell jsonLd={jsonLd}>
      {/* Band 1: FV (hero_surface: dark | light) */}
      <section
        className={`pb-14 pt-10 md:pb-24 md:pt-16 lg:flex lg:min-h-[calc(100vh-73px)] lg:items-center lg:py-16 ${
          isDarkHero
            ? "bg-[var(--color-surface-dark)] text-white"
            : "bg-[var(--color-surface-light)] text-[var(--color-text-primary)]"
        }`}
      >
        <div className="container-main">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="min-w-0 lg:col-span-6">
              <p
                className={`inline-flex items-center gap-2 text-xs font-semibold tracking-wide ${
                  isDarkHero
                    ? "text-[#FDBA74]"
                    : "rounded-full border border-[var(--color-border-subtle)] bg-[var(--color-surface-tint)] px-3.5 py-1.5 text-[var(--color-primary)]"
                }`}
              >
                {isDarkHero ? (
                  <span
                    className="inline-block h-px w-6 bg-[#FDBA74]"
                    aria-hidden="true"
                  />
                ) : null}
                <span>{spec.hero_fv.target_label}</span>
              </p>

              <h1
                className={`mt-5 text-[28px] font-bold leading-[1.24] tracking-tight sm:text-4xl lg:text-[44px] lg:leading-[1.18] ${
                  isDarkHero ? "text-white" : "text-[var(--color-primary)]"
                }`}
              >
                {spec.hero_fv.headline_lines &&
                spec.hero_fv.headline_lines.length > 0
                  ? spec.hero_fv.headline_lines.map((line, i) => (
                      <span key={line} className="block">
                        {line}
                        {i < spec.hero_fv.headline_lines!.length - 1 ? null : ""}
                      </span>
                    ))
                  : spec.hero_fv.headline}
              </h1>

              <p
                className={`mt-5 max-w-[34rem] text-[15px] leading-[1.85] md:text-base ${
                  isDarkHero ? "text-white/75" : "text-[var(--color-text-muted)]"
                }`}
              >
                {spec.hero_fv.subcopy}
              </p>

              {spec.hero_fv.proof_badges.length > 0 ? (
                <div
                  className={`mt-6 grid gap-2.5 sm:gap-3 ${
                    spec.hero_fv.proof_badges.length === 2
                      ? "grid-cols-2"
                      : spec.hero_fv.proof_badges.length === 1
                        ? "grid-cols-1 max-w-xs"
                        : "grid-cols-2 sm:grid-cols-3"
                  }`}
                >
                  {spec.hero_fv.proof_badges.slice(0, 3).map((badge) => (
                    <div
                      key={badge.label}
                      className={`rounded-xl border px-3 py-3 sm:px-4 ${
                        isDarkHero
                          ? "border-white/15 bg-white/[0.04]"
                          : "border-[var(--color-border-subtle)] bg-[var(--color-surface-tint)]/80"
                      }`}
                    >
                      <p
                        className={`text-[11px] font-medium ${
                          isDarkHero
                            ? "text-white/65"
                            : "text-[var(--color-text-muted)]"
                        }`}
                      >
                        {badge.label}
                      </p>
                      <p
                        className={`font-num mt-1 text-base font-bold leading-tight sm:text-xl ${
                          isDarkHero
                            ? "text-white"
                            : "text-[var(--color-primary)]"
                        }`}
                      >
                        {badge.value}
                      </p>
                      {badge.note ? (
                        <p
                          className={`mt-0.5 text-[11px] ${
                            isDarkHero
                              ? "text-white/55"
                              : "text-[var(--color-text-muted)]"
                          }`}
                        >
                          {badge.note}
                        </p>
                      ) : null}
                    </div>
                  ))}
                </div>
              ) : null}

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-start">
                <div className="flex flex-col">
                  <Link
                    href={spec.hero_fv.primary_cta.url}
                    className="btn-cta-primary w-full sm:w-auto sm:min-w-[230px]"
                  >
                    <span>{spec.hero_fv.primary_cta.label}</span>
                    <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </Link>
                  {spec.hero_fv.primary_cta.microcopy ? (
                    <span
                      className={`mt-1.5 text-center text-xs sm:text-left ${
                        isDarkHero
                          ? "text-white/60"
                          : "text-[var(--color-text-muted)]"
                      }`}
                    >
                      {spec.hero_fv.primary_cta.microcopy}
                    </span>
                  ) : null}
                </div>

                {showSecondaryCta ? (
                  <div className="flex flex-col">
                    <Link
                      href={spec.hero_fv.secondary_cta.url}
                      className={`${
                        isDarkHero ? "btn-cta-secondary-dark" : "btn-cta-secondary"
                      } w-full sm:w-auto sm:min-w-[210px]`}
                    >
                      <FileText className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>{spec.hero_fv.secondary_cta.label}</span>
                    </Link>
                    {spec.hero_fv.secondary_cta.microcopy ? (
                      <span
                        className={`mt-1.5 text-center text-xs sm:text-left ${
                          isDarkHero
                            ? "text-white/60"
                            : "text-[var(--color-text-muted)]"
                        }`}
                      >
                        {spec.hero_fv.secondary_cta.microcopy}
                      </span>
                    ) : null}
                  </div>
                ) : null}
              </div>
            </div>

            <div className="min-w-0 lg:col-span-6">
              {spec.hero_fv.visual.mode === "ui_mockup" &&
              spec.hero_fv.visual.ui_mockup ? (
                <HeroUiMockup
                  mockup={spec.hero_fv.visual.ui_mockup}
                  surface={heroSurface}
                />
              ) : spec.hero_fv.visual.mode === "photo" &&
                spec.hero_fv.visual.asset_path ? (
                <div
                  className={`overflow-hidden rounded-2xl border ${
                    isDarkHero
                      ? "border-white/15 bg-white/[0.04]"
                      : "border-[var(--color-border-subtle)] bg-[var(--color-surface-tint)] shadow-[0_20px_50px_rgba(19,41,75,0.08)]"
                  }`}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={assetUrl(spec.hero_fv.visual.asset_path)}
                    alt={spec.hero_fv.visual.alt ?? spec.company_profile.brand_name}
                    width={800}
                    height={600}
                    className="aspect-[4/3] w-full object-cover"
                  />
                </div>
              ) : (
                <div
                  className={`rounded-2xl border p-6 sm:p-8 ${
                    isDarkHero
                      ? "border-white/15 bg-white/[0.04]"
                      : "border-[var(--color-border-subtle)] bg-[var(--color-surface-tint)]"
                  }`}
                >
                  <p
                    className={`text-xs font-bold tracking-[0.14em] ${
                      isDarkHero ? "text-[#FDBA74]" : "text-[var(--color-accent)]"
                    }`}
                  >
                    {spec.hero_fv.visual.minimal_card?.eyebrow ??
                      spec.company_profile.brand_name}
                  </p>
                  <p
                    className={`mt-2 text-lg font-bold leading-snug sm:text-xl ${
                      isDarkHero ? "text-white" : "text-[var(--color-primary)]"
                    }`}
                  >
                    {spec.hero_fv.visual.minimal_card?.title ??
                      spec.standard_pricing.plan_name}
                  </p>
                  <dl
                    className={`mt-5 divide-y ${
                      isDarkHero
                        ? "divide-white/10 border-t border-white/10"
                        : "divide-[var(--color-border-subtle)] border-t border-[var(--color-border-subtle)]"
                    }`}
                  >
                    {(
                      spec.hero_fv.visual.minimal_card?.points ?? [
                        { label: "対象範囲", value: spec.standard_pricing.scope },
                        { label: "基本期間", value: spec.standard_pricing.duration },
                        {
                          label: "標準料金",
                          value: `${spec.standard_pricing.monthly_fee}${spec.standard_pricing.monthly_tax_note}`,
                        },
                      ]
                    ).map((pt) => (
                      <div
                        key={pt.label}
                        className="flex items-baseline justify-between gap-4 py-3.5 text-sm"
                      >
                        <dt
                          className={
                            isDarkHero
                              ? "text-white/65"
                              : "text-[var(--color-text-muted)]"
                          }
                        >
                          {pt.label}
                        </dt>
                        <dd
                          className={`font-bold text-right ${
                            isDarkHero
                              ? "text-white"
                              : "text-[var(--color-primary)]"
                          }`}
                        >
                          {pt.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Band 2: ABOUT & Representative (surface-light) */}
      <section className="section-pad bg-[var(--color-surface-light)]">
        <div className="container-main">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-7">
              {spec.company_profile.about_section.eyebrow ? (
                <p className="text-xs font-bold tracking-[0.14em] text-[var(--color-accent)]">
                  {spec.company_profile.about_section.eyebrow}
                </p>
              ) : (
                <div className="brand-accent-rule mb-5 w-12" />
              )}
              <h2 className="mt-2.5 text-2xl font-bold leading-snug tracking-tight text-[var(--color-primary)] md:text-[32px]">
                {spec.company_profile.about_section.heading}
              </h2>
              <div className="mt-6 space-y-4 text-[15px] leading-[1.9] text-[var(--color-text-primary)]/90">
                {spec.company_profile.about_section.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
              <div className="mt-7">
                <Link
                  href={spec.company_profile.about_section.cta_url}
                  className="inline-text-link inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap text-sm"
                >
                  <span>{spec.company_profile.about_section.cta_label}</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              {hasRepPhoto && rep.photo_asset ? (
                <div className="rounded-2xl border border-[var(--color-border-subtle)] bg-[var(--color-surface-tint)]/75 p-6 sm:p-7">
                  <div className="flex flex-col items-start gap-5 sm:flex-row sm:items-center">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={assetUrl(rep.photo_asset)}
                      alt={`${rep.title} ${rep.name}`}
                      width={160}
                      height={160}
                      className={`h-28 w-28 shrink-0 rounded-xl object-cover object-top shadow-sm sm:h-32 sm:w-32 ${
                        isMonoPortrait ? "grayscale contrast-[1.06]" : ""
                      }`}
                    />
                    <div>
                      <p className="text-xs font-semibold text-[var(--color-text-muted)]">
                        {spec.company_profile.legal_name}
                      </p>
                      <p className="mt-1 text-lg font-bold text-[var(--color-primary)]">
                        {rep.title} {rep.name}
                      </p>
                      {rep.english_name ? (
                        <p className="font-num text-xs text-[var(--color-text-muted)]">
                          {rep.english_name}
                        </p>
                      ) : null}
                    </div>
                  </div>
                  <p className="mt-5 border-t border-[var(--color-border-subtle)] pt-4 text-sm leading-[1.85] text-[var(--color-text-primary)]/90">
                    「{rep.message_summary}」
                  </p>
                </div>
              ) : (
                <div className="rounded-2xl border border-[var(--color-border-subtle)] bg-[var(--color-surface-tint)]/75 p-7 sm:p-8">
                  <p className="text-xs font-bold tracking-[0.12em] text-[var(--color-accent)]">
                    代表メッセージ
                  </p>
                  <blockquote className="mt-4 border-l-2 border-[var(--color-contrast-cta)] pl-4 text-[15px] font-medium leading-[1.9] text-[var(--color-text-primary)]">
                    「{rep.message_summary}」
                  </blockquote>
                  <div className="mt-6 border-t border-[var(--color-border-subtle)] pt-4">
                    <p className="text-xs font-semibold text-[var(--color-text-muted)]">
                      {spec.company_profile.legal_name}
                    </p>
                    <p className="mt-0.5 text-base font-bold text-[var(--color-primary)]">
                      {rep.title} {rep.name}
                      {rep.english_name ? (
                        <span className="font-num ml-2 text-xs font-normal text-[var(--color-text-muted)]">
                          {rep.english_name}
                        </span>
                      ) : null}
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Band 3: Support Pillars / Reasons (Zero-image 2x3 hairline icon grid) */}
      <SupportPillarsGrid
        eyebrow={spec.reasons.eyebrow}
        heading={spec.reasons.heading}
        lead={spec.reasons.digest_lead}
        pillars={supportPillars.slice(0, 6)}
        note={spec.reasons.support_note}
        detailLinkLabel="市場比較表・安全設計・お約束を見る"
        detailLinkHref="/reason/"
      />

      {/* Band 4: Dark Band — Borderless 1px-divider 4-col Metric Strip + Cases or Service Models */}
      {metrics4up.length > 0 || hasCases || hasModels ? (
        <section className="section-pad bg-[var(--color-surface-dark)] text-white">
          <div className="container-main">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div className="max-w-2xl">
                {spec.metrics_before_after.eyebrow ? (
                  <p className="text-xs font-bold tracking-[0.14em] text-[#FDBA74]">
                    {spec.metrics_before_after.eyebrow}
                  </p>
                ) : null}
                <h2 className="mt-2 text-2xl font-bold leading-snug tracking-tight text-white md:text-[32px]">
                  {spec.metrics_before_after.section_heading}
                </h2>
              </div>
              {hasCases || hasModels ? (
                <Link
                  href="/case/"
                  className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap text-sm font-semibold text-[#FDBA74] underline underline-offset-4 transition-colors hover:text-white"
                >
                  <span>
                    {hasCases ? "導入事例一覧を見る" : "支援モデル・対応業務例を見る"}
                  </span>
                  <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </Link>
              ) : (
                <Link
                  href="/service/"
                  className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap text-sm font-semibold text-[#FDBA74] underline underline-offset-4 transition-colors hover:text-white"
                >
                  <span>サービス詳細・進め方を見る</span>
                  <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </Link>
              )}
            </div>

            {/* Borderless 4-column stat strip separated only by 1px vertical dividers */}
            {metrics4up.length > 0 ? (
              <div
                className={`mt-10 grid grid-cols-2 border-y border-white/15 py-6 md:py-8 ${
                  metrics4up.length === 3 ? "md:grid-cols-3" : "md:grid-cols-4"
                } md:divide-x md:divide-white/15`}
              >
                {metrics4up.map((metric) => (
                  <div
                    key={metric.label}
                    className="px-4 py-3 text-left md:px-6 md:text-center"
                  >
                    <p className="text-xs font-medium text-white/65">
                      {metric.label}
                    </p>
                    <p className="mt-2 flex items-baseline gap-1 md:justify-center">
                      <span className="font-num text-3xl font-bold tracking-tight text-white sm:text-4xl">
                        {metric.value}
                      </span>
                      <span className="text-xs font-semibold text-[#FDBA74] sm:text-sm">
                        {metric.unit}
                      </span>
                    </p>
                  </div>
                ))}
              </div>
            ) : null}

            {/* Cases (real verified cases only) OR Service Models (honest zero-case models) */}
            {hasCases ? (
              <div
                className={`mt-10 grid gap-5 ${
                  spec.cases.slice(0, 3).length === 1
                    ? "md:grid-cols-1"
                    : spec.cases.slice(0, 3).length === 2
                      ? "md:grid-cols-2"
                      : "lg:grid-cols-3"
                }`}
              >
                {spec.cases.slice(0, 3).map((item) => (
                  <Link
                    key={item.slug}
                    href={`/case/${item.slug}/`}
                    className="group flex flex-col justify-between rounded-xl border border-white/15 bg-white/[0.03] p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#FDBA74]/60"
                  >
                    <div>
                      <span className="inline-block text-xs font-semibold text-[#FDBA74]">
                        {item.industry}
                      </span>
                      <h3 className="mt-2.5 text-base font-bold leading-snug text-white group-hover:text-[#FDBA74]">
                        {item.title}
                      </h3>
                      <dl className="mt-4 space-y-2.5 border-t border-white/10 pt-4 text-xs">
                        <div>
                          <dt className="text-[11px] font-semibold text-white/55">Before</dt>
                          <dd className="mt-0.5 leading-relaxed font-medium text-white/85">
                            {item.before_state}
                          </dd>
                        </div>
                        <div>
                          <dt className="text-[11px] font-semibold text-[#FDBA74]">After</dt>
                          <dd className="mt-0.5 leading-relaxed font-bold text-white">
                            {item.after_state}
                          </dd>
                        </div>
                      </dl>
                    </div>
                    <span className="mt-5 inline-flex shrink-0 items-center gap-1 whitespace-nowrap text-xs font-bold text-[#FDBA74]">
                      <span>事例の詳細を読む</span>
                      <ArrowRight
                        className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </span>
                  </Link>
                ))}
              </div>
            ) : hasModels ? (
              <div
                className={`mt-10 grid gap-5 ${
                  serviceModels.slice(0, 3).length === 1
                    ? "md:grid-cols-1"
                    : serviceModels.slice(0, 3).length === 2
                      ? "md:grid-cols-2"
                      : "lg:grid-cols-3"
                }`}
              >
                {serviceModels.slice(0, 3).map((model) => (
                  <Link
                    key={model.slug}
                    href={`/case/${model.slug}/`}
                    className="group flex flex-col justify-between rounded-xl border border-white/15 bg-white/[0.03] p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#FDBA74]/60"
                  >
                    <div>
                      <span className="inline-block text-xs font-semibold text-[#FDBA74]">
                        支援モデル｜{model.category}
                      </span>
                      <h3 className="mt-2.5 text-base font-bold leading-snug text-white group-hover:text-[#FDBA74]">
                        {model.title}
                      </h3>
                      <p className="mt-3 text-xs leading-relaxed text-white/75">
                        {model.typical_challenge}
                      </p>
                      <p className="mt-3 border-t border-white/10 pt-3 text-xs font-medium text-white/90">
                        想定範囲：{model.expected_scope}
                      </p>
                    </div>
                    <span className="mt-5 inline-flex shrink-0 items-center gap-1 whitespace-nowrap text-xs font-bold text-[#FDBA74]">
                      <span>対応ステップと成果物を見る</span>
                      <ArrowRight
                        className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </span>
                  </Link>
                ))}
              </div>
            ) : null}

            {spec.metrics_before_after.footnote ? (
              <p className="mt-6 text-xs leading-relaxed text-white/60">
                {spec.metrics_before_after.footnote}
              </p>
            ) : null}
          </div>
        </section>
      ) : null}

      {/* Band 5: Services Overview + Total-Cost Pricing Summary (surface-light) */}
      <section className="section-pad bg-[var(--color-surface-light)]">
        <div className="container-main space-y-12">
          <div>
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="text-xs font-bold tracking-[0.14em] text-[var(--color-accent)]">
                  SERVICE
                </p>
                <h2 className="mt-2 text-2xl font-bold tracking-tight text-[var(--color-primary)] md:text-[32px]">
                  提供サービス・標準料金
                </h2>
                <p className="mt-2 text-sm text-[var(--color-text-muted)]">
                  優先度の高い1業務から小さく始め、現場で毎日回る仕組みを定着させます。
                </p>
              </div>
              <Link
                href="/service/"
                className="inline-text-link shrink-0 whitespace-nowrap text-sm"
              >
                サービス一覧・詳細を見る
              </Link>
            </div>

            <div
              className={`mt-8 grid gap-5 ${
                spec.services.length === 1
                  ? "md:grid-cols-1"
                  : spec.services.length === 3
                    ? "lg:grid-cols-3"
                    : "md:grid-cols-2"
              }`}
            >
              {spec.services.map((service) => (
                <Link
                  key={service.slug}
                  href={service.url_path}
                  className="group flex flex-col justify-between rounded-xl border border-[var(--color-border-subtle)] bg-[var(--color-surface-tint)]/45 p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--color-primary)]/40 hover:bg-white hover:shadow-[0_10px_28px_rgba(19,41,75,0.06)]"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-[var(--color-primary)] border border-[var(--color-border-subtle)]">
                        {service.audience}
                      </span>
                      <span className="font-num text-sm font-bold text-[var(--color-text-muted)]">
                        {service.number}
                      </span>
                    </div>
                    <h3 className="mt-4 text-lg font-bold text-[var(--color-primary)] group-hover:text-[var(--color-contrast-cta)]">
                      {service.name}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--color-text-muted)]">
                      {service.short_summary}
                    </p>
                  </div>
                  <div className="mt-6 flex items-center justify-between gap-3 border-t border-[var(--color-border-subtle)] pt-4 text-xs">
                    <span className="font-semibold text-[var(--color-primary)]">
                      {service.pricing_guide.display_text}
                    </span>
                    <span className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap font-bold text-[var(--color-contrast-cta)]">
                      <span>詳細を見る</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          <PricingCard id="pricing" />

          {spec.industry_lps.length > 0 || spec.area_lps.length > 0 ? (
            <div className="grid gap-4 md:grid-cols-2">
              {spec.industry_lps.map((lp) => (
                <Link
                  key={lp.slug}
                  href={lp.url_path}
                  className="group flex items-start justify-between gap-4 rounded-xl border border-[var(--color-border-subtle)] bg-[var(--color-surface-tint)]/60 p-5 transition-colors hover:border-[var(--color-primary)]/40 hover:bg-white"
                >
                  <div>
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[var(--color-contrast-cta)]">
                      <Briefcase className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      業種別支援
                    </span>
                    <h3 className="mt-1.5 text-base font-bold text-[var(--color-primary)]">
                      {lp.industry_name}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-[var(--color-text-muted)]">
                      {lp.lead}
                    </p>
                  </div>
                  <ArrowUpRight
                    className="mt-1 h-4 w-4 shrink-0 text-[var(--color-primary)]"
                    aria-hidden="true"
                  />
                </Link>
              ))}
              {spec.area_lps.map((lp) => (
                <Link
                  key={lp.slug}
                  href={lp.url_path}
                  className="group flex items-start justify-between gap-4 rounded-xl border border-[var(--color-border-subtle)] bg-[var(--color-surface-tint)]/60 p-5 transition-colors hover:border-[var(--color-primary)]/40 hover:bg-white"
                >
                  <div>
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[var(--color-accent)]">
                      <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      エリア別支援
                    </span>
                    <h3 className="mt-1.5 text-base font-bold text-[var(--color-primary)]">
                      {lp.area_name}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-[var(--color-text-muted)]">
                      {lp.lead}
                    </p>
                  </div>
                  <ArrowUpRight
                    className="mt-1 h-4 w-4 shrink-0 text-[var(--color-primary)]"
                    aria-hidden="true"
                  />
                </Link>
              ))}
            </div>
          ) : null}
        </div>
      </section>

      {/* Band 6: Mid-Page CTA Band (surface-dark) */}
      <CtaBand />

      {/* Band 7: Flow + Curated FAQ (max 4) + Optional Column (max 3) */}
      <section className="section-pad bg-[var(--color-surface-tint)]">
        <div className="container-main space-y-16">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-[var(--color-primary)] md:text-[32px]">
              {spec.flow.heading}
            </h2>
            <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
              {spec.flow.steps.map((step) => (
                <div
                  key={step.step_number}
                  className="flex flex-col rounded-xl border border-[var(--color-border-subtle)] bg-white p-6"
                >
                  <span className="font-num text-2xl font-bold text-[var(--color-contrast-cta)]">
                    {step.step_number}
                  </span>
                  <h3 className="mt-2.5 text-base font-bold text-[var(--color-primary)]">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--color-text-muted)]">
                    {step.description}
                  </p>
                  {step.inline_link_text && step.inline_link_url ? (
                    <div className="mt-4 pt-1">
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

          {topFaqs.length > 0 ? (
            <div>
              <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
                <div>
                  <h2 className="text-2xl font-bold tracking-tight text-[var(--color-primary)] md:text-[30px]">
                    よくあるご質問
                  </h2>
                  <p className="mt-1.5 text-sm text-[var(--color-text-muted)]">
                    初回ご相談時によくいただく費用・期間・進め方のご質問をまとめました。
                  </p>
                </div>
                <Link
                  href="/reason/"
                  className="inline-text-link shrink-0 whitespace-nowrap text-sm"
                >
                  市場比較・お約束の詳細へ
                </Link>
              </div>
              <div className="mt-6">
                <FaqAccordion items={topFaqs} />
              </div>
            </div>
          ) : null}
        </div>
      </section>

      {articles.length > 0 ? (
        <section className="section-pad bg-[var(--color-surface-light)]">
          <div className="container-main">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="text-xs font-bold tracking-[0.14em] text-[var(--color-accent)]">
                  COLUMN
                </p>
                <h2 className="mt-2 text-2xl font-bold tracking-tight text-[var(--color-primary)] md:text-[32px]">
                  実務コラム
                </h2>
                <p className="mt-2 text-sm text-[var(--color-text-muted)]">
                  導入設計や現場定着の現場視点から、検討に役立つ実務知見を発信しています。
                </p>
              </div>
              <Link
                href="/column/"
                className="inline-text-link shrink-0 whitespace-nowrap text-sm"
              >
                コラム一覧を見る
              </Link>
            </div>

            <div
              className={`mt-8 grid gap-5 ${
                articles.slice(0, 3).length === 1
                  ? "md:grid-cols-1"
                  : articles.slice(0, 3).length === 2
                    ? "md:grid-cols-2"
                    : "md:grid-cols-3"
              }`}
            >
              {articles.slice(0, 3).map((article) => (
                <Link
                  key={article.slug}
                  href={`/column/${article.slug}/`}
                  className="group flex flex-col justify-between rounded-xl border border-[var(--color-border-subtle)] bg-white p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--color-primary)]/40 hover:shadow-[0_10px_28px_rgba(19,41,75,0.06)]"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="rounded-full bg-[var(--color-surface-tint)] px-2.5 py-0.5 font-semibold text-[var(--color-primary)]">
                        {article.category}
                      </span>
                      <span className="inline-flex shrink-0 items-center gap-1 text-[var(--color-text-muted)]">
                        <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                        <time dateTime={article.published_at}>
                          {article.published_at}
                        </time>
                      </span>
                    </div>
                    <h3 className="mt-3.5 text-base font-bold leading-snug text-[var(--color-primary)] group-hover:text-[var(--color-contrast-cta)]">
                      {article.title}
                    </h3>
                    <p className="mt-2.5 text-xs leading-relaxed text-[var(--color-text-muted)]">
                      {article.lead}
                    </p>
                  </div>
                  <span className="mt-5 inline-flex shrink-0 items-center gap-1 whitespace-nowrap text-xs font-bold text-[var(--color-contrast-cta)]">
                    <span>記事を読む</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <AskAiSection />

      <CtaBand
        heading={spec.cta_band.final_heading}
        body={spec.cta_band.final_body}
      />
    </SiteShell>
  );
}
