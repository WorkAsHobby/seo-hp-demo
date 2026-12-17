import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Calendar, Check, Clock } from "lucide-react";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { ColumnBottomLinks } from "@/components/column-bottom-links";
import { ColumnSidebarForm } from "@/components/column-sidebar-form";
import { CtaBand } from "@/components/cta-band";
import { FaqAccordion } from "@/components/faq-accordion";
import { SiteShell } from "@/components/site-shell";
import {
  articleJsonLd,
  breadcrumbJsonLd,
  faqPageJsonLd,
  organizationJsonLd,
} from "@/lib/json-ld";
import { buildPageMetadata } from "@/lib/metadata";
import {
  getArticleBySlug,
  getCaseBySlug,
  getServiceBySlug,
  getSiteSpec,
} from "@/lib/site-spec";

export function generateStaticParams() {
  return getSiteSpec().column_config.articles_meta.map((article) => ({
    slug: article.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) return {};
  return buildPageMetadata(article.seo_meta, `/column/${article.slug}/`);
}

export default async function ColumnArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) {
    notFound();
  }

  const spec = getSiteSpec();
  const relatedCase = getCaseBySlug(article.related_case_slug);
  const primaryService = getServiceBySlug(
    (article.related_service_slugs[0] ?? "ai") as
      | "ai"
      | "sales-enablement"
      | "staffing"
      | "bootcamp",
  );

  const breadcrumbs = [
    { name: "ホーム", path: "/" },
    { name: "実務コラム", path: "/column/" },
    { name: article.title, path: `/column/${article.slug}/` },
  ] as const;

  const jsonLd = [
    organizationJsonLd(),
    articleJsonLd(article),
    breadcrumbJsonLd(breadcrumbs),
    ...(article.faqs.length > 0 ? [faqPageJsonLd(article.faqs)] : []),
  ];

  return (
    <SiteShell jsonLd={jsonLd}>
      <Breadcrumbs entries={breadcrumbs} />

      <div className="bg-white py-10 md:py-16">
        <div className="container-main">
          <div className="grid items-start gap-10 lg:grid-cols-12">
            <article className="lg:col-span-8">
              <div className="flex flex-wrap items-center gap-3 text-xs text-[var(--color-text-muted)]">
                <span className="rounded-full bg-[var(--color-surface-tint)] px-3 py-1 font-bold text-[#121213]">
                  {article.category}
                </span>
                <span className="inline-flex items-center gap-1">
                  <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                  公開：<time dateTime={article.published_at}>{article.published_at}</time>
                </span>
                <span className="inline-flex items-center gap-1">
                  <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                  読了目安 約{article.reading_minutes}分
                </span>
              </div>

              <h1 className="mt-4 text-2xl font-bold leading-snug tracking-tight text-[#121213] sm:text-3xl md:text-[34px]">
                {article.seo_meta.h1}
              </h1>

              <p className="mt-5 text-[15px] leading-[1.9] text-[#121213]/85 md:text-base">
                {article.lead}
              </p>

              <div className="mt-7 rounded-2xl border border-[var(--color-border-subtle)] bg-[var(--color-surface-tint)] p-6">
                <h2 className="text-sm font-bold text-[#121213]">この記事の要点</h2>
                <ul className="mt-3 space-y-2.5">
                  {article.summary_points.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-[#121213]"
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

              <div className="mt-10 space-y-10">
                {article.sections.map((section, idx) => (
                  <section key={section.heading}>
                    <h2 className="border-l-4 border-[var(--color-brand-coral)] pl-3.5 text-xl font-bold leading-snug text-[#121213] sm:text-2xl">
                      {section.heading}
                    </h2>
                    <div className="mt-4 space-y-4 text-[15px] leading-[1.9] text-[#121213]/90">
                      {section.paragraphs.map((p) => (
                        <p key={p}>{p}</p>
                      ))}
                    </div>

                    {section.bullets && section.bullets.length > 0 ? (
                      <ul className="mt-4 space-y-2.5 rounded-xl bg-[var(--color-surface-tint)]/70 p-5">
                        {section.bullets.map((bullet) => (
                          <li
                            key={bullet}
                            className="flex items-start gap-2.5 text-sm leading-relaxed text-[#121213]"
                          >
                            <Check
                              className="mt-1 h-4 w-4 shrink-0 text-[var(--color-contrast-cta)]"
                              aria-hidden="true"
                            />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    ) : null}

                    {section.inline_link ? (
                      <p className="mt-4 text-sm leading-relaxed text-[var(--color-text-muted)]">
                        {section.inline_link.prefix}
                        <Link
                          href={section.inline_link.href}
                          className="inline-text-link"
                        >
                          {section.inline_link.label}
                        </Link>
                        {section.inline_link.suffix}
                      </p>
                    ) : null}

                    {idx === 1 ? (
                      <div className="mt-7 rounded-2xl bg-[#121213] p-6 text-white lg:hidden">
                        <p className="text-xs font-bold text-[var(--color-brand-coral)]">
                          初回30分無料相談
                        </p>
                        <p className="mt-1 text-base font-bold">
                          貴社の優先1業務を一緒に整理しませんか
                        </p>
                        <Link
                          href="/contact/"
                          className="btn-cta-primary mt-4 w-full text-sm"
                        >
                          <span>無料相談を予約する</span>
                          <ArrowRight className="h-4 w-4" aria-hidden="true" />
                        </Link>
                      </div>
                    ) : null}
                  </section>
                ))}
              </div>

              {article.faqs.length > 0 ? (
                <div className="mt-12">
                  <h2 className="text-xl font-bold text-[#121213]">
                    この記事に関するよくあるご質問
                  </h2>
                  <div className="mt-4">
                    <FaqAccordion items={article.faqs} />
                  </div>
                </div>
              ) : null}

              <div className="mt-10 grid gap-4 sm:grid-cols-2">
                <Link
                  href={primaryService.url_path}
                  className="rounded-xl border border-[var(--color-border-subtle)] bg-white p-5 transition-colors hover:border-[#121213]/40"
                >
                  <p className="text-xs font-bold text-[var(--color-contrast-cta)]">
                    関連サービス
                  </p>
                  <p className="mt-1 text-sm font-bold text-[#121213]">
                    {primaryService.name}
                  </p>
                </Link>
                {relatedCase ? (
                  <Link
                    href={`/cases/${relatedCase.slug}/`}
                    className="rounded-xl border border-[var(--color-border-subtle)] bg-white p-5 transition-colors hover:border-[#121213]/40"
                  >
                    <p className="text-xs font-bold text-[#0d7596]">関連支援モデル</p>
                    <p className="mt-1 text-sm font-bold text-[#121213]">
                      {relatedCase.title}
                    </p>
                  </Link>
                ) : null}
              </div>

              {/* Common Bottom Internal Links Block (Services / Area / Industry) */}
              <ColumnBottomLinks />
            </article>

            {/* Right Sidebar: Sticky Mini Contact Form (NO search, NO comments, NO RSS, NO share buttons) */}
            <aside className="lg:col-span-4">
              <ColumnSidebarForm
                articleTitle={article.title}
                documentUrl={spec.forms.document_download.url}
              />
            </aside>
          </div>
        </div>
      </div>

      <CtaBand />
    </SiteShell>
  );
}
