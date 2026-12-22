import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Calendar, Check, Clock, List, RefreshCw, User } from "lucide-react";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { ColumnBottomLinks } from "@/components/column-bottom-links";
import { ColumnSidebarForm } from "@/components/column-sidebar-form";
import { CtaBand } from "@/components/cta-band";
import { FaqAccordion } from "@/components/faq-accordion";
import { MarkdownArticleBody } from "@/components/markdown-article-body";
import { SiteShell } from "@/components/site-shell";
import { getColumnBySlug, getPublishedColumns } from "@/lib/columns";
import {
  articleJsonLd,
  breadcrumbJsonLd,
  faqPageJsonLd,
  organizationJsonLd,
} from "@/lib/json-ld";
import { buildPageMetadata } from "@/lib/metadata";
import {
  getCaseBySlug,
  getServiceBySlug,
  getServiceModelBySlug,
  getSiteSpec,
} from "@/lib/site-spec";

export function generateStaticParams(): { slug?: string[] }[] {
  const articles = getPublishedColumns();
  return [
    { slug: [] },
    ...articles.map((article) => ({ slug: [article.slug] })),
  ];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug?: string[] }>;
}) {
  const { slug } = await params;
  const spec = getSiteSpec();
  if (!slug || slug.length === 0) {
    return buildPageMetadata(spec.pages_meta.column, "/column/");
  }
  if (slug.length === 1) {
    const article = getColumnBySlug(slug[0]);
    if (article) {
      return buildPageMetadata(article.seo_meta, `/column/${article.slug}/`, {
        ogImage: article.og_image,
        noindex: article.noindex,
      });
    }
  }
  return {};
}

export default async function ColumnCatchAllPage({
  params,
}: {
  params: Promise<{ slug?: string[] }>;
}) {
  const { slug } = await params;
  const spec = getSiteSpec();

  // Index Page: /column/
  if (!slug || slug.length === 0) {
    const articles = getPublishedColumns();
    const breadcrumbs = [
      { name: "ホーム", path: "/" },
      { name: "実務コラム", path: "/column/" },
    ] as const;

    const jsonLd = [organizationJsonLd(), breadcrumbJsonLd(breadcrumbs)];

    return (
      <SiteShell jsonLd={jsonLd}>
        <Breadcrumbs entries={breadcrumbs} />

        <section className="bg-[var(--color-surface-light)] py-12 md:py-20">
          <div className="container-main max-w-4xl">
            <div className="brand-accent-rule mb-5 w-12" />
            <h1 className="text-3xl font-bold tracking-tight text-[var(--color-primary)] md:text-4xl">
              {spec.pages_meta.column.h1}
            </h1>
            <p className="mt-4 text-[15px] leading-[1.85] text-[var(--color-text-muted)] md:text-base">
              {spec.pages_meta.column.description}
            </p>
          </div>
        </section>

        <section className="section-pad bg-[var(--color-surface-tint)]">
          <div className="container-main">
            {articles.length > 0 ? (
              <div
                className={`grid gap-6 ${
                  articles.length === 1
                    ? "md:grid-cols-1"
                    : articles.length === 2
                      ? "md:grid-cols-2"
                      : "md:grid-cols-3"
                }`}
              >
                {articles.map((article) => (
                  <Link
                    key={article.slug}
                    href={`/column/${article.slug}/`}
                    className="group flex flex-col justify-between rounded-2xl border border-[var(--color-border-subtle)] bg-white p-6 transition-all hover:-translate-y-0.5 hover:border-[var(--color-primary)]/40 hover:shadow-[0_10px_28px_rgba(19,41,75,0.06)]"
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
                      <h2 className="mt-3.5 text-base font-bold leading-snug text-[var(--color-primary)] group-hover:text-[var(--color-contrast-cta)]">
                        {article.title}
                      </h2>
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
            ) : (
              <div className="mx-auto max-w-2xl rounded-2xl border border-[var(--color-border-subtle)] bg-white p-8 text-center">
                <h2 className="text-xl font-bold text-[var(--color-primary)]">
                  実務解説記事は順次公開予定です
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[var(--color-text-muted)]">
                  現在、現場での導入設計や運用のポイントを整理した解説記事を順次公開しています。具体的な支援内容や進め方はサービス詳細ページまたは無料相談よりご確認いただけます。
                </p>
                <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
                  <Link href="/service/" className="btn-cta-secondary text-sm">
                    サービス詳細・料金を見る
                  </Link>
                  <Link
                    href={spec.forms.customer_contact.url}
                    className="btn-cta-primary text-sm"
                  >
                    無料相談を申し込む
                  </Link>
                </div>
              </div>
            )}
          </div>
        </section>

        <CtaBand />
      </SiteShell>
    );
  }

  if (slug.length !== 1) {
    notFound();
  }

  const article = getColumnBySlug(slug[0]);
  if (!article) {
    notFound();
  }

  const relatedServices = article.related_service_slugs
    .map((s) => getServiceBySlug(s))
    .filter((s): s is NonNullable<typeof s> => Boolean(s));
  const relatedCases = (article.related_case_slugs ?? [])
    .map((s) => getCaseBySlug(s))
    .filter((c): c is NonNullable<typeof c> => Boolean(c));
  const relatedModels = (article.related_model_slugs ?? [])
    .map((s) => getServiceModelBySlug(s))
    .filter((m): m is NonNullable<typeof m> => Boolean(m));

  const authorDisplay =
    article.author?.trim() ||
    `${spec.company_profile.legal_name} 実務チーム`;

  const breadcrumbs = [
    { name: "ホーム", path: "/" },
    { name: "実務コラム", path: "/column/" },
    { name: article.title, path: `/column/${article.slug}/` },
  ] as const;

  const faqs = article.faqs ?? [];
  const summaryPoints = article.summary_points ?? [];
  const jsonLd = [
    organizationJsonLd(),
    articleJsonLd(article),
    breadcrumbJsonLd(breadcrumbs),
    ...(faqs.length > 0 ? [faqPageJsonLd(faqs)] : []),
  ];

  const pricingSummary = `${spec.standard_pricing.plan_name}（月額${spec.standard_pricing.monthly_fee}${spec.standard_pricing.monthly_tax_note}）や対応業務を1冊で確認できます。`;
  const ctaOverride = article.cta_override;

  return (
    <SiteShell jsonLd={jsonLd}>
      <Breadcrumbs entries={breadcrumbs} />

      <div className="bg-[var(--color-surface-light)] py-10 md:py-16">
        <div className="container-main">
          <div className="grid items-start gap-10 lg:grid-cols-12">
            <article className="min-w-0 lg:col-span-8">
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-[var(--color-text-muted)]">
                <span className="rounded-full bg-[var(--color-surface-tint)] px-3 py-1 font-bold text-[var(--color-primary)]">
                  {article.category}
                </span>
                <span className="inline-flex items-center gap-1">
                  <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                  公開：<time dateTime={article.published_at}>{article.published_at}</time>
                </span>
                {article.updated_at && article.updated_at !== article.published_at ? (
                  <span className="inline-flex items-center gap-1">
                    <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                    更新：<time dateTime={article.updated_at}>{article.updated_at}</time>
                  </span>
                ) : null}
                <span className="inline-flex items-center gap-1">
                  <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                  読了目安 約{article.reading_time_minutes}分
                </span>
                <span className="inline-flex items-center gap-1">
                  <User className="h-3.5 w-3.5" aria-hidden="true" />
                  {authorDisplay}
                </span>
              </div>

              <h1 className="mt-4 text-2xl font-bold leading-snug tracking-tight text-[var(--color-primary)] sm:text-3xl md:text-[34px]">
                {article.seo_meta.h1}
              </h1>

              <p className="mt-5 text-[15px] leading-[1.9] text-[var(--color-text-primary)]/90 md:text-base">
                {article.lead}
              </p>

              {summaryPoints.length > 0 ? (
                <div className="mt-7 rounded-2xl border border-[var(--color-border-subtle)] bg-[var(--color-surface-tint)] p-6">
                  <h2 className="text-sm font-bold text-[var(--color-primary)]">
                    この記事の要点
                  </h2>
                  <ul className="mt-3 space-y-2.5">
                    {summaryPoints.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--color-text-primary)]"
                      >
                        <Check
                          className="mt-1 h-4 w-4 shrink-0 text-[var(--color-contrast-cta)]"
                          aria-hidden="true"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}

              {article.headings.length > 0 ? (
                <nav
                  aria-label="記事の目次"
                  className="mt-6 rounded-2xl border border-[var(--color-border-subtle)] bg-white p-5 sm:p-6"
                >
                  <p className="inline-flex items-center gap-2 text-xs font-bold tracking-wide text-[var(--color-primary)]">
                    <List className="h-4 w-4 text-[var(--color-contrast-cta)]" aria-hidden="true" />
                    <span>目次</span>
                  </p>
                  <ol className="mt-3 space-y-2 text-sm">
                    {article.headings.map((h) => (
                      <li
                        key={h.id}
                        className={h.level === 3 ? "pl-4 text-xs" : "font-medium"}
                      >
                        <a
                          href={`#${h.id}`}
                          className="text-[var(--color-text-primary)] transition-colors hover:text-[var(--color-contrast-cta)] hover:underline underline-offset-4"
                        >
                          {h.text}
                        </a>
                      </li>
                    ))}
                  </ol>
                </nav>
              ) : null}

              <MarkdownArticleBody
                content={article.body}
                headings={article.headings}
              />

              <div className="mt-8 rounded-2xl bg-[var(--color-surface-dark)] p-6 text-white lg:hidden">
                <p className="text-xs font-bold text-[#FDBA74]">
                  {ctaOverride?.badge || "初回30分無料相談"}
                </p>
                <p className="mt-1 text-base font-bold">
                  {ctaOverride?.heading || "貴社の優先する業務を一緒に整理しませんか"}
                </p>
                <Link
                  href={ctaOverride?.primary_url || spec.forms.customer_contact.url}
                  className="btn-cta-primary mt-4 w-full text-sm"
                >
                  <span>{ctaOverride?.primary_label || "無料相談を申し込む"}</span>
                  <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </Link>
              </div>

              {faqs.length > 0 ? (
                <div className="mt-12">
                  <h2 className="text-xl font-bold text-[var(--color-primary)]">
                    この記事に関するよくあるご質問
                  </h2>
                  <div className="mt-4">
                    <FaqAccordion items={faqs} />
                  </div>
                </div>
              ) : null}

              {relatedServices.length > 0 ||
              relatedCases.length > 0 ||
              relatedModels.length > 0 ? (
                <div className="mt-10 grid gap-4 sm:grid-cols-2">
                  {relatedServices.map((service) => (
                    <Link
                      key={`svc-${service.slug}`}
                      href={service.url_path}
                      className="rounded-xl border border-[var(--color-border-subtle)] bg-white p-5 transition-colors hover:border-[var(--color-primary)]/40"
                    >
                      <p className="text-xs font-bold text-[var(--color-contrast-cta)]">
                        関連サービス
                      </p>
                      <p className="mt-1 text-sm font-bold text-[var(--color-primary)]">
                        {service.name}
                      </p>
                    </Link>
                  ))}
                  {relatedCases.map((item) => (
                    <Link
                      key={`case-${item.slug}`}
                      href={`/case/${item.slug}/`}
                      className="rounded-xl border border-[var(--color-border-subtle)] bg-white p-5 transition-colors hover:border-[var(--color-primary)]/40"
                    >
                      <p className="text-xs font-bold text-[var(--color-accent)]">
                        関連導入事例
                      </p>
                      <p className="mt-1 text-sm font-bold text-[var(--color-primary)]">
                        {item.title}
                      </p>
                    </Link>
                  ))}
                  {relatedModels.map((model) => (
                    <Link
                      key={`model-${model.slug}`}
                      href={`/case/${model.slug}/`}
                      className="rounded-xl border border-[var(--color-border-subtle)] bg-white p-5 transition-colors hover:border-[var(--color-primary)]/40"
                    >
                      <p className="text-xs font-bold text-[var(--color-accent)]">
                        関連支援モデル
                      </p>
                      <p className="mt-1 text-sm font-bold text-[var(--color-primary)]">
                        {model.title}
                      </p>
                    </Link>
                  ))}
                </div>
              ) : null}

              <ColumnBottomLinks />
            </article>

            {spec.column_config.sidebar_mini_form_enabled ? (
              <aside className="lg:col-span-4">
                <ColumnSidebarForm
                  articleTitle={article.title}
                  documentUrl={spec.forms.document_download.url}
                  documentEnabled={spec.forms.document_download.enabled}
                  pricingSummary={pricingSummary}
                />
              </aside>
            ) : null}
          </div>
        </div>
      </div>

      <CtaBand
        heading={ctaOverride?.heading}
        body={ctaOverride?.body}
      />
    </SiteShell>
  );
}
