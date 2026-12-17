import Link from "next/link";
import { BlueprintShell } from "@/components/blueprint/blueprint-shell";
import { BreadcrumbNav } from "@/components/blueprint/breadcrumb-nav";
import { ColumnCommonLinks } from "@/components/blueprint/column-common-links";
import { CtaBanner } from "@/components/blueprint/cta-banner";
import styles from "@/components/blueprint/blueprint.module.css";
import {
  breadcrumbJsonLd,
  organizationJsonLd,
} from "@/lib/blueprint/json-ld";
import {
  AI_STANDARD_PRICING,
  COLUMN_ARTICLES,
} from "@/lib/blueprint/site-data";
import { renewalMetadata } from "@/lib/renewal-metadata";

export const metadata = renewalMetadata(
  "AI業務実装・営業組織構築コラム一覧",
  "法人向けAI導入の定着手順、AI業務コンサルの選び方と費用相場、属人化した法人営業の仕組み化手順など、実務判断に役立つ記事をまとめています。",
  "/column",
);

export default function ColumnIndexPage() {
  const breadcrumbs = [
    { name: "ホーム", path: "/" },
    { name: "コラム", path: "/column" },
  ] as const;

  const jsonLd = [organizationJsonLd(), breadcrumbJsonLd(breadcrumbs)];

  return (
    <BlueprintShell jsonLd={jsonLd}>
      <BreadcrumbNav entries={breadcrumbs} />

      <section className={styles.hero} aria-labelledby="column-index-title">
        <div className={styles.container}>
          <span className={styles.eyebrow}>COLUMN / 実務解説記事</span>
          <h1 id="column-index-title" className={styles.heroTitle}>
            AI業務実装・営業組織構築コラム
          </h1>
          <p className={styles.sectionLead} style={{ color: "var(--ink)" }}>
            「導入したAIをどう業務定着させるか」「外部支援会社の費用と選び方をどう見極めるか」「営業の属人化をどう解消するか」など、法人担当者の実務判断に直結する解説記事を公開しています。
          </p>
        </div>
      </section>

      <section className={styles.section} aria-labelledby="column-list-heading">
        <div className={styles.container}>
          <div className={styles.columnLayout}>
            <div>
              <h2
                id="column-list-heading"
                className={styles.sectionTitle}
                style={{ marginBottom: 22 }}
              >
                公開記事一覧（{COLUMN_ARTICLES.length}本）
              </h2>
              <div style={{ display: "grid", gap: 20 }}>
                {COLUMN_ARTICLES.map((article) => (
                  <article key={article.slug} className={styles.card}>
                    <div
                      style={{
                        display: "flex",
                        flexWrap: "wrap",
                        gap: 10,
                        alignItems: "center",
                      }}
                    >
                      <span className={styles.badge}>{article.category}</span>
                      <time
                        dateTime={article.publishedAt}
                        style={{ fontSize: 12.5, color: "var(--muted)" }}
                      >
                        公開：{article.publishedAt}
                      </time>
                      <span style={{ fontSize: 12.5, color: "var(--muted)" }}>
                        読了目安：約{article.readingMinutes}分
                      </span>
                    </div>
                    <h3 className={styles.cardTitle} style={{ fontSize: 20 }}>
                      <Link href={`/column/${article.slug}`}>
                        {article.title}
                      </Link>
                    </h3>
                    <p className={styles.cardBody}>{article.lead}</p>
                    <div>
                      <Link
                        href={`/column/${article.slug}`}
                        className={styles.inlineTextLink}
                      >
                        この記事を読む →
                      </Link>
                    </div>
                  </article>
                ))}
              </div>

              <ColumnCommonLinks />
            </div>

            <aside className={styles.sidebarSticky} aria-label="無料相談のご案内">
              <div className={styles.sidebarCtaCard}>
                <span className={styles.badge}>初回相談無料</span>
                <h2 style={{ fontSize: 18, margin: 0, lineHeight: 1.5 }}>
                  AI業務実装・営業仕組み化の無料相談
                </h2>
                <p className={styles.cardBody}>
                  記事の内容を自社業務へどう当てはめるか、1業務の優先度整理から無料でお話しできます。
                </p>
                <p style={{ fontSize: 12.5, color: "var(--deep)", margin: 0 }}>
                  標準目安：{AI_STANDARD_PRICING.monthlyFee}／
                  {AI_STANDARD_PRICING.duration}
                </p>
                <Link
                  href="/contact"
                  className={styles.ctaButton}
                  style={{ width: "100%", minHeight: 46, padding: "10px 18px" }}
                >
                  無料相談を申し込む
                </Link>
                <Link href="/services" className={styles.inlineTextLink}>
                  サービス・標準料金を見る →
                </Link>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <CtaBanner variant="final" />
    </BlueprintShell>
  );
}
