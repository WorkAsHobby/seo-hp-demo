import Link from "next/link";
import {
  CASE_STUDIES,
  COLUMN_ARTICLES,
  PLACEHOLDER_BADGE,
  type SolutionPageItem,
} from "@/lib/blueprint/site-data";
import {
  breadcrumbJsonLd,
  faqJsonLd,
  organizationJsonLd,
  serviceJsonLd,
} from "@/lib/blueprint/json-ld";
import { BlueprintShell } from "./blueprint-shell";
import { BreadcrumbNav } from "./breadcrumb-nav";
import { CtaBanner } from "./cta-banner";
import { FaqAccordion } from "./faq-accordion";
import styles from "./blueprint.module.css";

export function SolutionDetailView({
  solution,
}: {
  readonly solution: SolutionPageItem;
}) {
  const breadcrumbs = [
    { name: "ホーム", path: "/" },
    { name: "サービス", path: "/services" },
    { name: solution.h1, path: solution.href },
  ] as const;

  const relatedCases = CASE_STUDIES.filter((item) =>
    solution.relatedCaseSlugs.includes(item.slug),
  );
  const relatedColumns = COLUMN_ARTICLES.filter((item) =>
    solution.relatedColumnSlugs.includes(item.slug),
  );

  const jsonLd = [
    organizationJsonLd(),
    breadcrumbJsonLd(breadcrumbs),
    serviceJsonLd({
      name: solution.h1,
      description: solution.metaDescription,
      path: solution.href,
      serviceType: solution.kind,
      areaServed:
        solution.slug === "tokyo-ai-consulting" ? "東京都・首都圏および全国オンライン" : "JP",
      priceText: solution.pricingNote,
    }),
    faqJsonLd(solution.faqs),
  ];

  return (
    <BlueprintShell jsonLd={jsonLd}>
      <BreadcrumbNav entries={breadcrumbs} />

      <section className={styles.hero} aria-labelledby="solution-hero-title">
        <div className={styles.container}>
          <span className={styles.eyebrow}>{solution.kind}</span>
          <h1 id="solution-hero-title" className={styles.heroTitle}>
            {solution.h1}
          </h1>
          <p className={styles.sectionLead} style={{ color: "var(--ink)" }}>
            {solution.lead}
          </p>
          <div className={styles.aiSummaryBox}>
            <p className={styles.aiSummaryLabel}>支援の要点</p>
            <p className={styles.aiSummaryText}>{solution.aiSummary}</p>
          </div>
          <div className={styles.ctaGroup}>
            <Link href="/contact?service=ai" className={styles.ctaButton}>
              このテーマについて無料相談する
            </Link>
            <Link
              href={solution.primaryServiceHref}
              className={styles.secondaryButton}
            >
              {solution.primaryServiceLabel}
            </Link>
          </div>
        </div>
      </section>

      <section
        className={`${styles.section} ${styles.sectionWhite}`}
        aria-labelledby="solution-cases-title"
      >
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <p className={styles.sectionKicker}>01 / RELATED CASES</p>
            <h2 id="solution-cases-title" className={styles.sectionTitle}>
              関連する導入事例・支援モデル（3枠）
            </h2>
            <p className={styles.sectionLead}>
              実案件の個別企業名・定量数値は公開前確認・差し替え対象として明示しています。各カードから詳細な支援プロセスをご確認いただけます。
            </p>
          </div>
          <div className={styles.grid3}>
            {relatedCases.map((item) => (
              <article key={item.slug} className={styles.card}>
                <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                  <span className={styles.badge}>{item.category}</span>
                  <span className={styles.placeholderBadge}>
                    {PLACEHOLDER_BADGE}
                  </span>
                </div>
                <h3 className={styles.cardTitle}>{item.title}</h3>
                <p className={styles.cardBody}>{item.summary}</p>
                <div style={{ marginTop: "auto" }}>
                  <Link
                    href={`/cases/${item.slug}`}
                    className={styles.inlineTextLink}
                  >
                    詳細を見る →
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.section} aria-labelledby="unique-context-title">
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <p className={styles.sectionKicker}>02 / SPECIFIC APPROACH</p>
            <h2 id="unique-context-title" className={styles.sectionTitle}>
              {solution.uniqueContextTitle}
            </h2>
          </div>

          <div className={styles.grid3} style={{ marginBottom: 32 }}>
            {solution.uniqueContextPoints.map((point, index) => (
              <article key={point.title} className={styles.card}>
                <span className={styles.badge}>POINT 0{index + 1}</span>
                <h3 className={styles.cardTitle}>{point.title}</h3>
                <p className={styles.cardBody}>{point.body}</p>
              </article>
            ))}
          </div>

          <h3 style={{ fontSize: 21, marginBottom: 16 }}>具体的な支援メニュー</h3>
          <div className={styles.grid3} style={{ marginBottom: 32 }}>
            {solution.supportMenu.map((menu) => (
              <article key={menu.title} className={styles.cardTint}>
                <h4 style={{ fontSize: 16.5, margin: 0 }}>{menu.title}</h4>
                <p className={styles.cardBody}>{menu.body}</p>
              </article>
            ))}
          </div>

          <div className={styles.grid2}>
            <div className={styles.card}>
              <span className={styles.badge}>相性の良い企業</span>
              <ul className={styles.bulletList}>
                {solution.goodFit.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <div className={styles.card}>
              <span className={styles.badge}>向いていないケース</span>
              <ul className={styles.bulletList}>
                {solution.notGoodFit.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className={styles.cardTint} style={{ marginTop: 24 }}>
            <h3 style={{ fontSize: 17, margin: 0 }}>料金・契約条件の目安</h3>
            <p className={styles.cardBody} style={{ color: "var(--ink)" }}>
              {solution.pricingNote}
            </p>
          </div>
        </div>
      </section>

      <CtaBanner
        variant="mid"
        serviceParam="ai"
        heading="貴社の状況に合わせた進め方を、初回無料相談で整理します"
        body="まずは現在お使いの資料・業務フローの概要をお聞かせください。オンライン・対面のいずれも対応可能です。"
      />

      <section className={styles.section} aria-labelledby="solution-faq-title">
        <div className={styles.container}>
          <h2
            id="solution-faq-title"
            className={styles.sectionTitle}
            style={{ marginBottom: 20 }}
          >
            よくあるご質問
          </h2>
          <FaqAccordion faqs={solution.faqs} />
        </div>
      </section>

      <section
        className={`${styles.section} ${styles.sectionTint}`}
        aria-labelledby="solution-cross-title"
      >
        <div className={styles.container}>
          <h2
            id="solution-cross-title"
            className={styles.sectionTitle}
            style={{ marginBottom: 20 }}
          >
            関連する支援ページ・コラム
          </h2>
          <div className={styles.grid2}>
            <article className={styles.card}>
              <span className={styles.badge}>テーマ別 ⇔ 地域別 相互リンク</span>
              <h3 className={styles.cardTitle}>{solution.crossSolutionLabel}</h3>
              <p className={styles.cardBody}>{solution.crossSolutionSummary}</p>
              <Link
                href={solution.crossSolutionHref}
                className={styles.inlineTextLink}
              >
                こちらの支援ページを見る →
              </Link>
            </article>

            <article className={styles.card}>
              <span className={styles.badge}>関連コラム・サービス</span>
              <h3 className={styles.cardTitle}>合わせて読まれている解説記事</h3>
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
                <li>
                  <Link
                    href={solution.primaryServiceHref}
                    className={styles.inlineTextLink}
                  >
                    {solution.primaryServiceLabel}
                  </Link>
                </li>
              </ul>
            </article>
          </div>
        </div>
      </section>

      <CtaBanner variant="final" serviceParam="ai" />
    </BlueprintShell>
  );
}
