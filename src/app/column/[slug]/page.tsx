import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BlueprintShell } from "@/components/blueprint/blueprint-shell";
import { BreadcrumbNav } from "@/components/blueprint/breadcrumb-nav";
import { ColumnCommonLinks } from "@/components/blueprint/column-common-links";
import { CtaBanner } from "@/components/blueprint/cta-banner";
import { FaqAccordion } from "@/components/blueprint/faq-accordion";
import { RepresentativeCard } from "@/components/blueprint/representative-card";
import styles from "@/components/blueprint/blueprint.module.css";
import {
  articleJsonLd,
  breadcrumbJsonLd,
  faqJsonLd,
  organizationJsonLd,
} from "@/lib/blueprint/json-ld";
import {
  AI_STANDARD_PRICING,
  COLUMN_ARTICLES,
  getCaseStudyBySlug,
  getColumnBySlug,
} from "@/lib/blueprint/site-data";
import { renewalMetadata } from "@/lib/renewal-metadata";

export function generateStaticParams() {
  return COLUMN_ARTICLES.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({
  params,
}: {
  readonly params: Promise<{ readonly slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getColumnBySlug(slug);
  if (!article) {
    return renewalMetadata("コラム", "実務解説記事です。", "/column");
  }
  return renewalMetadata(
    article.metaTitle,
    article.metaDescription,
    `/column/${article.slug}`,
  );
}

export default async function ColumnArticlePage({
  params,
}: {
  readonly params: Promise<{ readonly slug: string }>;
}) {
  const { slug } = await params;
  const article = getColumnBySlug(slug);
  if (!article) notFound();

  const breadcrumbs = [
    { name: "ホーム", path: "/" },
    { name: "コラム", path: "/column" },
    { name: article.title, path: `/column/${article.slug}` },
  ] as const;

  const relatedCase = getCaseStudyBySlug(article.relatedCaseSlug);
  const otherArticles = COLUMN_ARTICLES.filter(
    (entry) => entry.slug !== article.slug,
  );

  const jsonLd = [
    organizationJsonLd(),
    breadcrumbJsonLd(breadcrumbs),
    articleJsonLd({
      headline: article.title,
      description: article.metaDescription,
      path: `/column/${article.slug}`,
      datePublished: article.publishedAt,
      dateModified: article.updatedAt,
      type: "BlogPosting",
    }),
    ...(article.faqs.length > 0 ? [faqJsonLd(article.faqs)] : []),
  ];

  return (
    <BlueprintShell jsonLd={jsonLd}>
      <BreadcrumbNav entries={breadcrumbs} />

      <section className={styles.hero} aria-labelledby="article-h1">
        <div className={styles.container}>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 10, marginBottom: 14 }}>
            <span className={styles.badge}>{article.category}</span>
            <time
              dateTime={article.publishedAt}
              style={{ fontSize: 13, color: "var(--muted)" }}
            >
              公開日：{article.publishedAt}
            </time>
            <time
              dateTime={article.updatedAt}
              style={{ fontSize: 13, color: "var(--muted)" }}
            >
              更新日：{article.updatedAt}
            </time>
            <span style={{ fontSize: 13, color: "var(--muted)" }}>
              読了目安：約{article.readingMinutes}分
            </span>
          </div>
          <h1 id="article-h1" className={styles.heroTitle}>
            {article.title}
          </h1>
          <p className={styles.sectionLead} style={{ color: "var(--ink)" }}>
            {article.lead}
          </p>
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.container}>
          <div className={styles.columnLayout}>
            <article className={styles.articleBody}>
              <div className={styles.cardTint} style={{ marginBottom: 24 }}>
                <h2 style={{ fontSize: 16.5, margin: 0 }}>この記事の要点</h2>
                <ul className={styles.checkList}>
                  {article.summaryPoints.map((point) => (
                    <li key={point}>
                      <span className={styles.checkMark} aria-hidden="true">
                        ✓
                      </span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {article.sections.map((section, index) => (
                <div key={section.heading}>
                  <h2 className={styles.articleH2}>{section.heading}</h2>
                  {section.paragraphs.map((text) => (
                    <p key={text} className={styles.articleParagraph}>
                      {text}
                    </p>
                  ))}
                  {section.bullets && (
                    <ul
                      className={styles.bulletList}
                      style={{ marginBottom: 18 }}
                    >
                      {section.bullets.map((bullet) => (
                        <li key={bullet}>{bullet}</li>
                      ))}
                    </ul>
                  )}
                  {section.inlineLink && (
                    <p className={styles.articleParagraph}>
                      {section.inlineLink.prefix}
                      <Link
                        href={section.inlineLink.href}
                        className={styles.inlineTextLink}
                      >
                        {section.inlineLink.label}
                      </Link>
                      {section.inlineLink.suffix}
                    </p>
                  )}

                  {index === 1 && (
                    <div
                      className={styles.cardTint}
                      style={{ marginBlock: 24 }}
                    >
                      <p
                        style={{
                          fontSize: 13,
                          fontWeight: 700,
                          color: "var(--deep)",
                          margin: 0,
                        }}
                      >
                        自社業務への当てはめでお悩みの方へ
                      </p>
                      <p className={styles.cardBody}>
                        現在の業務フロー・元資料を伺い、最初の1業務の選び方と標準料金の目安を初回無料で整理します。
                      </p>
                      <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
                        <Link
                          href="/contact"
                          className={styles.ctaButton}
                          style={{ minHeight: 44, padding: "10px 20px" }}
                        >
                          無料相談を申し込む
                        </Link>
                        <Link
                          href={article.relatedServiceHref}
                          className={styles.secondaryButton}
                          style={{ minHeight: 44, padding: "10px 18px" }}
                        >
                          {article.relatedServiceLabel}を見る
                        </Link>
                      </div>
                    </div>
                  )}
                </div>
              ))}

              {article.faqs.length > 0 && (
                <div style={{ marginTop: 32 }}>
                  <h2 className={styles.articleH2}>この記事に関連するよくある質問</h2>
                  <FaqAccordion faqs={article.faqs} />
                </div>
              )}

              <div style={{ marginTop: 32 }}>
                <RepresentativeCard compact />
              </div>

              <div className={styles.cardTint} style={{ marginTop: 28 }}>
                <h2 style={{ fontSize: 17, margin: 0 }}>
                  この記事と合わせて確認したい関連ページ
                </h2>
                <ul className={styles.commonLinksList}>
                  <li>
                    関連サービス：
                    <Link
                      href={article.relatedServiceHref}
                      className={styles.inlineTextLink}
                    >
                      {article.relatedServiceLabel}
                    </Link>
                  </li>
                  {relatedCase && (
                    <li>
                      関連導入事例：
                      <Link
                        href={`/cases/${relatedCase.slug}`}
                        className={styles.inlineTextLink}
                      >
                        {relatedCase.title}
                      </Link>
                    </li>
                  )}
                  <li>
                    関連テーマ・地域ページ：
                    <Link
                      href={article.relatedSolutionHref}
                      className={styles.inlineTextLink}
                    >
                      {article.relatedSolutionLabel}
                    </Link>
                  </li>
                </ul>
              </div>

              {/* 全記事共通の最下部内部リンクテンプレート */}
              <ColumnCommonLinks />
            </article>

            {/* サイドバー：相談CTA特化（検索窓・コメント・RSS・過剰シェアボタン一切なし） */}
            <aside className={styles.sidebarSticky} aria-label="サイドバー相談導線">
              <div className={styles.sidebarCtaCard}>
                <span className={styles.badge}>初回相談無料・営業勧誘なし</span>
                <h2 style={{ fontSize: 18, margin: 0, lineHeight: 1.5 }}>
                  自社業務へのAI実装・営業仕組み化をご相談ください
                </h2>
                <p className={styles.cardBody}>
                  「どの業務から始めるべきか」「標準6か月・月額16.5万円（税込）でどこまで実装できるか」を率直にご案内します。
                </p>
                <p style={{ fontSize: 12.5, color: "var(--muted)", margin: 0 }}>
                  {AI_STANDARD_PRICING.scope}：{AI_STANDARD_PRICING.monthlyFee}
                </p>
                <Link
                  href="/contact"
                  className={styles.ctaButton}
                  style={{ width: "100%", minHeight: 46, padding: "10px 18px" }}
                >
                  無料相談フォームへ進む
                </Link>
                <p style={{ fontSize: 12.5, margin: 0 }}>
                  または{" "}
                  <Link href="/contact" className={styles.inlineTextLink}>
                    1分で入力できる相談フォーム
                  </Link>{" "}
                  からどうぞ。
                </p>
              </div>

              <div className={styles.card}>
                <h3 style={{ fontSize: 15, fontWeight: 700, margin: 0 }}>
                  関連するコラム記事
                </h3>
                <ul className={styles.commonLinksList}>
                  {otherArticles.map((other) => (
                    <li key={other.slug}>
                      <Link
                        href={`/column/${other.slug}`}
                        className={styles.inlineTextLink}
                      >
                        {other.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <CtaBanner variant="final" />
    </BlueprintShell>
  );
}
