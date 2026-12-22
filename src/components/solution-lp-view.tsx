import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check, FileText, MapPin } from "lucide-react";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { AskAiSection } from "@/components/ask-ai-section";
import { CtaBand } from "@/components/cta-band";
import { FaqAccordion } from "@/components/faq-accordion";
import { PromisesGrid } from "@/components/promises-grid";
import { SiteShell } from "@/components/site-shell";
import {
  breadcrumbJsonLd,
  faqPageJsonLd,
  organizationJsonLd,
} from "@/lib/json-ld";
import {
  getAreaLpBySlug,
  getCaseBySlug,
  getIndustryLpBySlug,
  getServiceModelBySlug,
  getSiteSpec,
  type AreaLpSpec,
  type IndustryLpSpec,
} from "@/lib/site-spec";

type SolutionLpViewProps =
  | { readonly mode: "industry"; readonly lp: IndustryLpSpec }
  | { readonly mode: "area"; readonly lp: AreaLpSpec };

export function SolutionLpView(props: SolutionLpViewProps) {
  const spec = getSiteSpec();
  const isIndustry = props.mode === "industry";
  const lp = props.lp;
  const label =
    props.mode === "industry" ? props.lp.industry_name : props.lp.area_name;
  const primaryService = spec.services[0];

  const featuredCases = lp.featured_case_slugs
    .map((slug) => getCaseBySlug(slug))
    .filter((c): c is NonNullable<typeof c> => Boolean(c));
  const featuredModels =
    featuredCases.length === 0
      ? lp.featured_case_slugs
          .map((slug) => getServiceModelBySlug(slug))
          .filter((m): m is NonNullable<typeof m> => Boolean(m))
      : [];

  const crossLinks = isIndustry
    ? props.lp.related_area_slugs
        .map((slug) => getAreaLpBySlug(slug))
        .filter((a): a is NonNullable<typeof a> => Boolean(a))
        .map((area) => ({
          badge: "関連エリア別支援",
          title: area.area_name,
          lead: area.lead,
          url: area.url_path,
        }))
    : props.lp.related_industry_slugs
        .map((slug) => getIndustryLpBySlug(slug))
        .filter((i): i is NonNullable<typeof i> => Boolean(i))
        .map((ind) => ({
          badge: "関連業種別支援",
          title: ind.industry_name,
          lead: ind.lead,
          url: ind.url_path,
        }));

  const breadcrumbs = [
    { name: "ホーム", path: "/" },
    { name: "サービス一覧", path: "/service/" },
    { name: label, path: lp.url_path },
  ] as const;

  const jsonLd = [
    organizationJsonLd(),
    breadcrumbJsonLd(breadcrumbs),
    ...(lp.faqs.length > 0 ? [faqPageJsonLd(lp.faqs)] : []),
  ];

  return (
    <SiteShell jsonLd={jsonLd}>
      <Breadcrumbs entries={breadcrumbs} />

      {/* FV (surface-light) */}
      <section className="bg-[var(--color-surface-light)] py-12 md:py-20">
        <div className="container-main max-w-4xl">
          <span className="inline-block rounded-full bg-[var(--color-surface-tint)] px-3.5 py-1 text-xs font-bold text-[var(--color-primary)]">
            {isIndustry ? "業種別業務改善支援" : "エリア別支援（現地訪問＋オンライン）"}
          </span>
          <h1 className="mt-4 text-2xl font-bold leading-snug tracking-tight text-[var(--color-primary)] sm:text-4xl">
            {lp.seo_meta.h1}
          </h1>
          <p className="mt-4 text-[15px] leading-[1.85] text-[var(--color-text-muted)] md:text-base">
            {lp.lead}
          </p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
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
      </section>

      {/* Second View: Featured Cases or Service Models (surface-dark) */}
      {featuredCases.length > 0 ? (
        <section className="section-pad bg-[var(--color-surface-dark)] text-white">
          <div className="container-main">
            <h2 className="text-2xl font-bold tracking-tight text-white">
              関連する導入事例・定量成果
            </h2>
            <div className="mt-7 grid gap-5 md:grid-cols-2">
              {featuredCases.map((item) => (
                <Link
                  key={item.slug}
                  href={`/case/${item.slug}/`}
                  className="group flex flex-col justify-between rounded-2xl border border-white/15 bg-white/[0.04] p-6 transition-colors hover:border-[#FDBA74]/70"
                >
                  <div>
                    <span className="text-xs font-semibold text-[#FDBA74]">
                      {item.industry}
                    </span>
                    <h3 className="mt-2 text-base font-bold leading-snug text-white">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-xs leading-relaxed text-white/80">
                      Before：{item.before_state} → After：{item.after_state}
                    </p>
                  </div>
                  <span className="mt-4 inline-flex shrink-0 items-center gap-1 whitespace-nowrap text-xs font-bold text-[#FDBA74]">
                    <span>事例詳細を見る</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      ) : featuredModels.length > 0 ? (
        <section className="section-pad bg-[var(--color-surface-dark)] text-white">
          <div className="container-main">
            <h2 className="text-2xl font-bold tracking-tight text-white">
              関連する支援モデル・対応業務例
            </h2>
            <div className="mt-7 grid gap-5 md:grid-cols-2">
              {featuredModels.map((model) => (
                <Link
                  key={model.slug}
                  href={`/case/${model.slug}/`}
                  className="group flex flex-col justify-between rounded-2xl border border-white/15 bg-white/[0.04] p-6 transition-colors hover:border-[#FDBA74]/70"
                >
                  <div>
                    <span className="text-xs font-semibold text-[#FDBA74]">
                      {model.category}
                    </span>
                    <h3 className="mt-2 text-base font-bold leading-snug text-white">
                      {model.title}
                    </h3>
                    <p className="mt-2.5 text-xs leading-relaxed text-white/80">
                      {model.expected_scope}
                    </p>
                  </div>
                  <span className="mt-4 inline-flex shrink-0 items-center gap-1 whitespace-nowrap text-xs font-bold text-[#FDBA74]">
                    <span>支援モデル詳細を見る</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {/* Unique Context + Approaches (surface-tint) */}
      <section className="section-pad bg-[var(--color-surface-tint)]">
        <div className="container-main space-y-12">
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <h2 className="text-2xl font-bold tracking-tight text-[var(--color-primary)]">
                {isIndustry
                  ? "現場で改善が止まりやすい背景"
                  : "拠点からの現地訪問・オンライン対応方針"}
              </h2>
              <p className="mt-3 text-sm leading-[1.85] text-[var(--color-text-muted)]">
                {isIndustry ? props.lp.market_context : props.lp.local_context}
              </p>
              {!isIndustry ? (
                <div className="mt-5 rounded-xl border border-[var(--color-border-subtle)] bg-white p-5">
                  <p className="flex items-center gap-1.5 text-xs font-bold text-[var(--color-accent)]">
                    <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />
                    対応都道府県
                  </p>
                  <ul className="mt-2.5 flex flex-wrap gap-2 text-sm text-[var(--color-text-primary)]">
                    {props.lp.covered_prefectures.map((pref) => (
                      <li
                        key={pref}
                        className="rounded-full bg-[var(--color-surface-tint)] px-3 py-1 text-xs font-semibold"
                      >
                        {pref}
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}
            </div>

            <div className="space-y-4 lg:col-span-7">
              {isIndustry ? (
                <div className="rounded-2xl border border-[var(--color-border-subtle)] bg-white p-6">
                  <h3 className="text-base font-bold text-[var(--color-primary)]">
                    よく寄せられるご相談課題
                  </h3>
                  <ul className="mt-4 space-y-3">
                    {props.lp.industry_pains.map((pain) => (
                      <li
                        key={pain}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--color-text-primary)]"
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
              ) : (
                <div className="rounded-2xl border border-[var(--color-border-subtle)] bg-white p-6">
                  <h3 className="text-base font-bold text-[var(--color-primary)]">
                    現地確認とオンライン伴走の進め方
                  </h3>
                  <p className="mt-3 text-sm leading-[1.85] text-[var(--color-text-muted)]">
                    {props.lp.in_person_support_policy}
                  </p>
                </div>
              )}

              <div className="rounded-2xl border border-[var(--color-border-subtle)] bg-white p-6">
                <h3 className="text-base font-bold text-[var(--color-primary)]">
                  {spec.company_profile.brand_name}の具体アプローチ
                </h3>
                <ul className="mt-4 space-y-3">
                  {lp.approaches.map((step, i) => (
                    <li
                      key={step}
                      className="flex items-start gap-3 text-sm leading-relaxed text-[var(--color-text-primary)]"
                    >
                      <span className="font-num mt-0.5 shrink-0 text-xs font-bold text-[var(--color-contrast-cta)]">
                        0{i + 1}
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-[var(--color-border-subtle)] bg-white p-6">
            <h3 className="text-base font-bold text-[var(--color-primary)]">
              料金・契約条件の目安
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[var(--color-text-muted)]">
              {lp.pricing_note}
            </p>
            <div className="mt-3 flex flex-wrap gap-5 text-sm">
              {primaryService ? (
                <Link href={primaryService.url_path} className="inline-text-link">
                  {primaryService.name}の詳細を見る
                </Link>
              ) : null}
              <Link href="/service/#pricing" className="inline-text-link">
                サービス一覧・料金目安へ
              </Link>
            </div>
          </div>

          <PromisesGrid
            canDoTitle="向いている企業・ご相談ケース"
            cannotDoTitle="向いていないケース"
            canDoItems={lp.fit_companies}
            cannotDoItems={lp.non_fit_companies}
          />
        </div>
      </section>

      {/* Cross-links + FAQ (surface-light) */}
      <section className="section-pad bg-[var(--color-surface-light)]">
        <div className="container-main space-y-12">
          {crossLinks.length > 0 ? (
            <div>
              <h2 className="text-xl font-bold text-[var(--color-primary)]">
                あわせてご覧いただける関連支援ページ
              </h2>
              <div className="mt-5 grid gap-5 md:grid-cols-2">
                {crossLinks.map((cross) => (
                  <Link
                    key={cross.url}
                    href={cross.url}
                    className="group flex items-start justify-between gap-4 rounded-2xl border border-[var(--color-border-subtle)] bg-[var(--color-surface-tint)] p-6 transition-colors hover:border-[var(--color-primary)]/40 hover:bg-white"
                  >
                    <div>
                      <span className="text-xs font-bold text-[var(--color-contrast-cta)]">
                        {cross.badge}
                      </span>
                      <h3 className="mt-1.5 text-base font-bold text-[var(--color-primary)]">
                        {cross.title}
                      </h3>
                      <p className="mt-1.5 text-sm text-[var(--color-text-muted)]">
                        {cross.lead}
                      </p>
                    </div>
                    <ArrowUpRight
                      className="h-5 w-5 shrink-0 text-[var(--color-primary)]"
                      aria-hidden="true"
                    />
                  </Link>
                ))}
              </div>
            </div>
          ) : null}

          {lp.faqs.length > 0 ? (
            <div>
              <h2 className="text-2xl font-bold tracking-tight text-[var(--color-primary)]">
                よくあるご質問
              </h2>
              <div className="mt-5">
                <FaqAccordion items={lp.faqs} />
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
