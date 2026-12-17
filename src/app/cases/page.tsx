import Link from "next/link";
import { BlueprintShell } from "@/components/blueprint/blueprint-shell";
import { BreadcrumbNav } from "@/components/blueprint/breadcrumb-nav";
import { CtaBanner } from "@/components/blueprint/cta-banner";
import { CustomerVoiceGrid } from "@/components/blueprint/customer-voice-grid";
import styles from "@/components/blueprint/blueprint.module.css";
import {
  breadcrumbJsonLd,
  organizationJsonLd,
} from "@/lib/blueprint/json-ld";
import {
  CASE_STUDIES,
  COLUMN_ARTICLES,
  PLACEHOLDER_BADGE,
  SOLUTION_PAGES,
} from "@/lib/blueprint/site-data";
import { renewalMetadata } from "@/lib/renewal-metadata";

export const metadata = renewalMetadata(
  "導入事例・支援モデル一覧",
  "WorkAsHobbyのAI業務実装支援・営業組織づくりの導入事例モデル3枠をご紹介。業務の課題、支援ステップ、成果物、確認指標を1件ずつ個別ページで公開しています。",
  "/cases",
);

export default function CasesIndexPage() {
  const breadcrumbs = [
    { name: "ホーム", path: "/" },
    { name: "導入事例", path: "/cases" },
  ] as const;

  const jsonLd = [organizationJsonLd(), breadcrumbJsonLd(breadcrumbs)];

  return (
    <BlueprintShell jsonLd={jsonLd}>
      <BreadcrumbNav entries={breadcrumbs} />

      <section className={styles.hero} aria-labelledby="cases-hero-title">
        <div className={styles.container}>
          <span className={styles.eyebrow}>CASE STUDIES / 導入事例</span>
          <h1 id="cases-hero-title" className={styles.heroTitle}>
            導入事例・支援モデル一覧
          </h1>
          <div className={styles.aiSummaryBox}>
            <p className={styles.aiSummaryLabel}>公開ポリシーとプレビュー境界</p>
            <p className={styles.aiSummaryText}>
              WorkAsHobbyでは、トップページへの断片掲載にとどめず、課題・支援アプローチ・成果物・確認指標を構造化した個別ページで事例を公開する設計を採用しています。現在プレビュー段階のため、実案件の個別企業名・確認済み定量数値・お客様コメントは{" "}
              <strong>{PLACEHOLDER_BADGE}</strong>{" "}
              として明示し、掲載許諾を得た一次情報のみを公開前に反映します。
            </p>
          </div>
          <div className={styles.ctaGroup}>
            <Link href="/contact" className={styles.ctaButton}>
              自社課題に近い事例・進め方を相談する
            </Link>
            <Link href="/services" className={styles.secondaryButton}>
              サービス一覧を見る
            </Link>
          </div>
        </div>
      </section>

      <section className={styles.section} aria-labelledby="cases-list-title">
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <p className={styles.sectionKicker}>01 / THREE CASE MODELS</p>
            <h2 id="cases-list-title" className={styles.sectionTitle}>
              個別事例・支援モデル（全3枠）
            </h2>
          </div>

          <div className={styles.grid3}>
            {CASE_STUDIES.map((item) => (
              <article key={item.slug} className={styles.card}>
                <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                  <span className={styles.badge}>
                    CASE {item.number} / {item.category}
                  </span>
                  <span className={styles.placeholderBadge}>
                    {PLACEHOLDER_BADGE}
                  </span>
                </div>
                <p style={{ fontSize: 12.5, color: "var(--muted)", margin: 0 }}>
                  {item.industryLabel}
                </p>
                <h3 className={styles.cardTitle}>{item.title}</h3>
                <p className={styles.cardBody}>{item.summary}</p>
                <ul className={styles.bulletList}>
                  {item.deliverables.map((deliv) => (
                    <li key={deliv}>{deliv}</li>
                  ))}
                </ul>
                <div
                  style={{
                    marginTop: "auto",
                    paddingTop: 10,
                    display: "flex",
                    flexDirection: "column",
                    gap: 8,
                  }}
                >
                  <Link
                    href={`/cases/${item.slug}`}
                    className={styles.inlineTextLink}
                  >
                    この事例モデルの詳細ページを見る →
                  </Link>
                  <Link href={item.serviceHref} className={styles.inlineTextLink}>
                    関連サービス：{item.serviceLabel}
                  </Link>
                </div>
              </article>
            ))}
          </div>

          <CustomerVoiceGrid />
        </div>
      </section>

      <CtaBanner
        variant="mid"
        heading="貴社の業種・業務に近い進め方を無料相談でご案内します"
        body="公開前の匿名事例の考え方や、1業務の実装計画・費用感を初回相談で整理いたします。"
      />

      <section
        className={`${styles.section} ${styles.sectionTint}`}
        aria-labelledby="cases-related-title"
      >
        <div className={styles.container}>
          <h2
            id="cases-related-title"
            className={styles.sectionTitle}
            style={{ marginBottom: 20 }}
          >
            関連するテーマ別・地域別支援／コラム
          </h2>
          <div className={styles.grid2}>
            <div className={styles.card}>
              <h3 className={styles.cardTitle}>テーマ別・対応エリア別ページ</h3>
              <ul className={styles.commonLinksList}>
                {SOLUTION_PAGES.map((sol) => (
                  <li key={sol.slug}>
                    <Link href={sol.href} className={styles.inlineTextLink}>
                      {sol.h1}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div className={styles.card}>
              <h3 className={styles.cardTitle}>関連コラム記事</h3>
              <ul className={styles.commonLinksList}>
                {COLUMN_ARTICLES.map((col) => (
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
