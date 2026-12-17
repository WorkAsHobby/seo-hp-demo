import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BlueprintShell } from "@/components/blueprint/blueprint-shell";
import { BreadcrumbNav } from "@/components/blueprint/breadcrumb-nav";
import { CtaBanner } from "@/components/blueprint/cta-banner";
import styles from "@/components/blueprint/blueprint.module.css";
import {
  articleJsonLd,
  breadcrumbJsonLd,
  organizationJsonLd,
} from "@/lib/blueprint/json-ld";
import {
  CASE_STUDIES,
  COLUMN_ARTICLES,
  PLACEHOLDER_BADGE,
  getCaseStudyBySlug,
} from "@/lib/blueprint/site-data";
import { renewalMetadata } from "@/lib/renewal-metadata";

export function generateStaticParams() {
  return CASE_STUDIES.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({
  params,
}: {
  readonly params: Promise<{ readonly slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const item = getCaseStudyBySlug(slug);
  if (!item) {
    return renewalMetadata("導入事例", "導入事例の詳細ページです。", "/cases");
  }
  return renewalMetadata(item.title, item.summary, `/cases/${item.slug}`);
}

export default async function CaseDetailPage({
  params,
}: {
  readonly params: Promise<{ readonly slug: string }>;
}) {
  const { slug } = await params;
  const item = getCaseStudyBySlug(slug);
  if (!item) notFound();

  const breadcrumbs = [
    { name: "ホーム", path: "/" },
    { name: "導入事例", path: "/cases" },
    { name: `事例モデル ${item.number}`, path: `/cases/${item.slug}` },
  ] as const;

  const otherCases = CASE_STUDIES.filter((entry) => entry.slug !== item.slug);
  const relatedColumns = COLUMN_ARTICLES.filter((col) =>
    item.relatedColumnSlugs.includes(col.slug),
  );

  const jsonLd = [
    organizationJsonLd(),
    breadcrumbJsonLd(breadcrumbs),
    articleJsonLd({
      headline: item.title,
      description: item.summary,
      path: `/cases/${item.slug}`,
      datePublished: item.publishedAt,
      dateModified: item.publishedAt,
      type: "Article",
    }),
  ];

  return (
    <BlueprintShell jsonLd={jsonLd}>
      <BreadcrumbNav entries={breadcrumbs} />

      <section className={styles.hero} aria-labelledby="case-detail-title">
        <div className={styles.container}>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 14 }}>
            <span className={styles.badge}>
              CASE {item.number} / {item.category}
            </span>
            <span className={styles.placeholderBadge}>{PLACEHOLDER_BADGE}</span>
          </div>
          <h1 id="case-detail-title" className={styles.heroTitle}>
            {item.title}
          </h1>
          <p className={styles.sectionLead} style={{ color: "var(--ink)" }}>
            {item.summary}
          </p>
          <p style={{ fontSize: 13, color: "#7c2d12", marginTop: 12 }}>
            ※ {item.statusNote}
          </p>
          <div className={styles.ctaGroup}>
            <Link href="/contact" className={styles.ctaButton}>
              この事例に近い業務を無料相談する
            </Link>
            <Link href={item.serviceHref} className={styles.secondaryButton}>
              {item.serviceLabel}
            </Link>
          </div>
        </div>
      </section>

      <section className={styles.section} aria-labelledby="case-body-title">
        <div className={styles.containerNarrow}>
          <div className={styles.card} style={{ gap: 24 }}>
            <div>
              <span className={styles.badge}>01 / 導入前の課題</span>
              <h2 id="case-body-title" className={styles.articleH2} style={{ marginTop: 10 }}>
                背景と現場のボトルネック
              </h2>
              <p className={styles.articleParagraph}>{item.challenge}</p>
            </div>

            <div>
              <span className={styles.badge}>02 / 実施した支援アプローチ</span>
              <h2 className={styles.articleH2} style={{ marginTop: 10 }}>
                業務設計・実装・定着の進め方
              </h2>
              <ul className={styles.checkList}>
                {item.approach.map((step) => (
                  <li key={step}>
                    <span className={styles.checkMark} aria-hidden="true">
                      ✓
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className={styles.grid2}>
              <div className={styles.cardTint}>
                <h3 className={styles.cardTitle}>主な成果物イメージ</h3>
                <ul className={styles.bulletList}>
                  {item.deliverables.map((deliv) => (
                    <li key={deliv}>{deliv}</li>
                  ))}
                </ul>
              </div>
              <div className={styles.cardTint}>
                <h3 className={styles.cardTitle}>効果を確認する指標（KPI例）</h3>
                <ul className={styles.bulletList}>
                  {item.expectedKpis.map((kpi) => (
                    <li key={kpi}>{kpi}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div
              className={styles.previewGuardNotice}
              data-placeholder-boundary="case-metrics-and-voice"
            >
              <h3 style={{ fontSize: 16, margin: "0 0 8px" }}>
                定量実績値・お客様の声（{PLACEHOLDER_BADGE}）
              </h3>
              <p style={{ margin: "0 0 8px" }}>{item.confirmedResultPlaceholder}</p>
              <p style={{ margin: 0 }}>{item.customerVoicePlaceholder}</p>
            </div>
          </div>
        </div>
      </section>

      <CtaBanner
        variant="mid"
        heading="同様の課題をお持ちでしたら、まずは無料相談で業務を整理しませんか？"
        body="元資料や現在の工程を伺い、1業務から着手した場合の進め方と標準料金の目安をお伝えします。"
      />

      <section
        className={`${styles.section} ${styles.sectionTint}`}
        aria-labelledby="case-links-title"
      >
        <div className={styles.container}>
          <h2
            id="case-links-title"
            className={styles.sectionTitle}
            style={{ marginBottom: 20 }}
          >
            関連サービス・他の導入事例・コラム
          </h2>
          <div className={styles.grid3}>
            <div className={styles.card}>
              <h3 className={styles.cardTitle}>関連サービス・専用ページ</h3>
              <ul className={styles.commonLinksList}>
                <li>
                  <Link href={item.serviceHref} className={styles.inlineTextLink}>
                    {item.serviceLabel}
                  </Link>
                </li>
                <li>
                  <Link href={item.solutionHref} className={styles.inlineTextLink}>
                    {item.solutionLabel}
                  </Link>
                </li>
                <li>
                  <Link href="/why-wah" className={styles.inlineTextLink}>
                    WorkAsHobbyが選ばれる理由を見る
                  </Link>
                </li>
              </ul>
            </div>

            <div className={styles.card}>
              <h3 className={styles.cardTitle}>他の導入事例モデル</h3>
              <ul className={styles.commonLinksList}>
                {otherCases.map((other) => (
                  <li key={other.slug}>
                    <Link
                      href={`/cases/${other.slug}`}
                      className={styles.inlineTextLink}
                    >
                      {other.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className={styles.card}>
              <h3 className={styles.cardTitle}>関連コラム記事</h3>
              <ul className={styles.commonLinksList}>
                {relatedColumns.map((col) => (
                  <li key={col.slug}>
                    <Link
                      href={`/column/${col.slug}`}
                      className={styles.inlineTextLink}
                    >
                      {col.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <CtaBanner variant="final" />
    </BlueprintShell>
  );
}
