import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check, FileText, MapPin } from "lucide-react";
import { Breadcrumbs } from "@/components/breadcrumbs";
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
  type AreaLpSpec,
  type IndustryLpSpec,
} from "@/lib/site-spec";

type SolutionLpViewProps =
  | { readonly mode: "industry"; readonly lp: IndustryLpSpec }
  | { readonly mode: "area"; readonly lp: AreaLpSpec };

export function SolutionLpView(props: SolutionLpViewProps) {
  const isIndustry = props.mode === "industry";
  const lp = props.lp;
  const label =
    props.mode === "industry" ? props.lp.industry_name : props.lp.area_name;
  const featuredCases = lp.featured_case_slugs
    .map((slug) => getCaseBySlug(slug))
    .filter((c): c is NonNullable<typeof c> => Boolean(c));

  const crossLinks = isIndustry
    ? props.lp.related_area_slugs.map((slug) => {
        const area = getAreaLpBySlug(slug);
        return {
          badge: "関連エリア別支援",
          title: area.area_name,
          lead: area.lead,
          url: area.url_path,
        };
      })
    : props.lp.related_industry_slugs.map((slug) => {
        const ind = getIndustryLpBySlug(slug);
        return {
          badge: "関連テーマ・業種別支援",
          title: ind.industry_name,
          lead: ind.lead,
          url: ind.url_path,
        };
      });

  const breadcrumbs = [
    { name: "ホーム", path: "/" },
    { name: "サービス一覧", path: "/services/" },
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

      {/* FV (#FFFFFF) */}
      <section className="bg-white py-12 md:py-20">
        <div className="container-main max-w-4xl">
          <span className="inline-block rounded-full bg-[var(--color-surface-tint)] px-3.5 py-1 text-xs font-bold text-[#121213]">
            {isIndustry ? "テーマ・業種別支援" : "エリア別支援（対面＋オンライン）"}
          </span>
          <h1 className="mt-4 text-2xl font-bold leading-snug tracking-tight text-[#121213] sm:text-4xl">
            {lp.seo_meta.h1}
          </h1>
          <p className="mt-4 text-[15px] leading-[1.85] text-[var(--color-text-muted)] md:text-base">
            {lp.lead}
          </p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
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
      </section>

      {/* Second View: Featured 3 Cases (#121213 DARK) */}
      <section className="section-pad bg-[var(--color-surface-dark)] text-white">
        <div className="container-main">
          <h2 className="text-2xl font-bold tracking-tight text-white">
            関連する支援モデル（3件）
          </h2>
          <div className="mt-7 grid gap-5 lg:grid-cols-3">
            {featuredCases.map((item) => (
              <Link
                key={item.slug}
                href={`/cases/${item.slug}/`}
                className="group flex flex-col justify-between rounded-2xl border border-white/12 bg-[#1B1C20] p-6 transition-colors hover:border-[var(--color-brand-coral)]/60"
              >
                <div>
                  <span className="text-xs font-semibold text-[var(--color-brand-coral)]">
                    {item.industry}
                  </span>
                  <h3 className="mt-2 text-base font-bold leading-snug text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-xs leading-relaxed text-white/75">
                    Before：{item.before_state} → After：{item.after_state}
                  </p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-[var(--color-brand-coral)]">
                  <span>モデル詳細を見る</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Unique Context + Approaches (#F5F6F8) */}
      <section className="section-pad bg-[var(--color-surface-tint)]">
        <div className="container-main space-y-12">
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <h2 className="text-2xl font-bold tracking-tight text-[#121213]">
                {isIndustry
                  ? "現場でAI活用が止まりやすい構造課題"
                  : "品川・五反田拠点からの対面・オンライン対応方針"}
              </h2>
              <p className="mt-3 text-sm leading-[1.85] text-[var(--color-text-muted)]">
                {isIndustry ? props.lp.market_context : props.lp.local_context}
              </p>
              {!isIndustry ? (
                <div className="mt-5 rounded-xl border border-[var(--color-border-subtle)] bg-white p-5">
                  <p className="flex items-center gap-1.5 text-xs font-bold text-[#0d7596]">
                    <MapPin className="h-4 w-4" aria-hidden="true" />
                    対応エリア
                  </p>
                  <ul className="mt-2.5 space-y-1.5 text-sm text-[#121213]">
                    {props.lp.covered_prefectures.map((pref) => (
                      <li key={pref}>{pref}</li>
                    ))}
                  </ul>
                </div>
              ) : null}
            </div>

            <div className="space-y-4 lg:col-span-7">
              {isIndustry ? (
                <div className="rounded-2xl border border-[var(--color-border-subtle)] bg-white p-6">
                  <h3 className="text-base font-bold text-[#121213]">
                    よく寄せられるご相談課題
                  </h3>
                  <ul className="mt-4 space-y-3">
                    {props.lp.industry_pains.map((pain) => (
                      <li
                        key={pain}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-[#121213]"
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
                  <h3 className="text-base font-bold text-[#121213]">
                    対面ヒアリングとオンライン伴走の進め方
                  </h3>
                  <p className="mt-3 text-sm leading-[1.85] text-[var(--color-text-muted)]">
                    {props.lp.in_person_support_policy}
                  </p>
                </div>
              )}

              <div className="rounded-2xl border border-[var(--color-border-subtle)] bg-white p-6">
                <h3 className="text-base font-bold text-[#121213]">
                  WorkAsHobbyの具体アプローチ
                </h3>
                <ul className="mt-4 space-y-3">
                  {lp.approaches.map((step, i) => (
                    <li
                      key={step}
                      className="flex items-start gap-3 text-sm leading-relaxed text-[#121213]"
                    >
                      <span className="font-num mt-0.5 text-xs font-bold text-[var(--color-brand-coral)]">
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
            <h3 className="text-base font-bold text-[#121213]">標準料金条件</h3>
            <p className="mt-2 text-sm leading-relaxed text-[var(--color-text-muted)]">
              {lp.pricing_note}
            </p>
            <div className="mt-3 flex flex-wrap gap-5 text-sm">
              <Link href="/ai/" className="inline-text-link">
                AI活用支援の詳細を見る
              </Link>
              <Link href="/services/#pricing" className="inline-text-link">
                サービス一覧・料金表へ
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

      {/* Cross-links + FAQ (#FFFFFF) */}
      <section className="section-pad bg-white">
        <div className="container-main space-y-12">
          <div>
            <h2 className="text-xl font-bold text-[#121213]">
              あわせてご覧いただける関連支援ページ
            </h2>
            <div className="mt-5 grid gap-5 md:grid-cols-2">
              {crossLinks.map((cross) => (
                <Link
                  key={cross.url}
                  href={cross.url}
                  className="group flex items-start justify-between gap-4 rounded-2xl border border-[var(--color-border-subtle)] bg-[var(--color-surface-tint)] p-6 transition-colors hover:border-[#121213]/40 hover:bg-white"
                >
                  <div>
                    <span className="text-xs font-bold text-[var(--color-contrast-cta)]">
                      {cross.badge}
                    </span>
                    <h3 className="mt-1.5 text-base font-bold text-[#121213]">
                      {cross.title}
                    </h3>
                    <p className="mt-1.5 text-sm text-[var(--color-text-muted)]">
                      {cross.lead}
                    </p>
                  </div>
                  <ArrowUpRight className="h-5 w-5 shrink-0 text-[#121213]" aria-hidden="true" />
                </Link>
              ))}
              <Link
                href="/ai/"
                className="group flex items-start justify-between gap-4 rounded-2xl border border-[var(--color-border-subtle)] bg-[var(--color-surface-tint)] p-6 transition-colors hover:border-[#121213]/40 hover:bg-white"
              >
                <div>
                  <span className="text-xs font-bold text-[#0d7596]">主力サービス</span>
                  <h3 className="mt-1.5 text-base font-bold text-[#121213]">
                    AI活用支援（AI業務実装・コンサルティング）
                  </h3>
                  <p className="mt-1.5 text-sm text-[var(--color-text-muted)]">
                    1業務・基本6か月の新規スタンダード支援範囲と標準料金をご確認いただけます。
                  </p>
                </div>
                <ArrowUpRight className="h-5 w-5 shrink-0 text-[#121213]" aria-hidden="true" />
              </Link>
            </div>
          </div>

          {lp.faqs.length > 0 ? (
            <div>
              <h2 className="text-2xl font-bold tracking-tight text-[#121213]">
                よくあるご質問
              </h2>
              <div className="mt-5">
                <FaqAccordion items={lp.faqs} />
              </div>
            </div>
          ) : null}
        </div>
      </section>

      <CtaBand />
    </SiteShell>
  );
}
