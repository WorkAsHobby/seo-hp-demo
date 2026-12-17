import Link from "next/link";
import {
  AI_STANDARD_PRICING,
  CASE_STUDIES,
  COLUMN_ARTICLES,
  PLACEHOLDER_BADGE,
  SERVICES_DATA,
  SOLUTION_PAGES,
  type ServiceOverview,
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
import { CustomerVoiceGrid } from "./customer-voice-grid";
import { FaqAccordion } from "./faq-accordion";
import styles from "./blueprint.module.css";

export function ServiceDetailView({
  service,
}: {
  readonly service: ServiceOverview;
}) {
  const breadcrumbs = [
    { name: "ホーム", path: "/" },
    { name: "サービス", path: "/services" },
    { name: service.label, path: service.href },
  ] as const;

  const relatedCases = CASE_STUDIES.filter((item) =>
    service.relatedCaseSlugs.includes(item.slug),
  );
  const relatedColumns = COLUMN_ARTICLES.filter((item) =>
    service.relatedColumnSlugs.includes(item.slug),
  );
  const relatedSolutions = SOLUTION_PAGES.filter((item) =>
    service.relatedSolutionSlugs.includes(item.slug),
  );
  const otherServices = SERVICES_DATA.filter(
    (item) => item.slug !== service.slug,
  );

  const jsonLd = [
    organizationJsonLd(),
    breadcrumbJsonLd(breadcrumbs),
    serviceJsonLd({
      name: service.label,
      description: service.summary,
      path: service.href,
      serviceType: service.english,
      priceText: service.pricingSummary,
    }),
    faqJsonLd(service.faqs),
  ];

  return (
    <BlueprintShell jsonLd={jsonLd}>
      <BreadcrumbNav entries={breadcrumbs} />

      <section className={styles.hero} aria-labelledby="service-hero-title">
        <div className={styles.container}>
          <span className={styles.eyebrow}>
            {service.number} / {service.audience}
          </span>
          <h1 id="service-hero-title" className={styles.heroTitle}>
            {service.label}：{service.headline}
          </h1>
          <div className={styles.aiSummaryBox}>
            <p className={styles.aiSummaryLabel}>サービス概要</p>
            <p className={styles.aiSummaryText}>{service.summary}</p>
          </div>
          <div className={styles.ctaGroup}>
            <Link
              href={`/contact?service=${service.slug}`}
              className={styles.ctaButton}
            >
              この支援について無料相談する
            </Link>
            <Link href="/why-wah" className={styles.secondaryButton}>
              選ばれる理由・他社比較を見る
            </Link>
          </div>
        </div>
      </section>

      <section className={styles.section} aria-labelledby="problems-title">
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <p className={styles.sectionKicker}>01 / TARGET &amp; SUPPORT</p>
            <h2 id="problems-title" className={styles.sectionTitle}>
              このような課題をお持ちの企業・担当者様へ
            </h2>
          </div>

          <div className={styles.grid2}>
            <div className={styles.card}>
              <h3 className={styles.cardTitle}>よくあるご相談・課題</h3>
              <ul className={styles.checkList}>
                {service.targetProblems.map((problem) => (
                  <li key={problem}>
                    <span className={styles.checkMark} aria-hidden="true">
                      ✓
                    </span>
                    <span>{problem}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className={styles.cardTint}>
              <h3 className={styles.cardTitle}>標準的な支援内容・成果物イメージ</h3>
              <div style={{ display: "grid", gap: 14 }}>
                {service.deliverables.map((item) => (
                  <div key={item.title}>
                    <h4 style={{ fontSize: 15.5, margin: "0 0 4px" }}>
                      {item.title}
                    </h4>
                    <p className={styles.cardBody}>{item.body}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className={styles.grid2} style={{ marginTop: 24 }}>
            <div className={styles.card}>
              <span className={styles.badge}>相性の良いケース</span>
              <h3 className={styles.cardTitle}>向いている企業・ご依頼</h3>
              <ul className={styles.bulletList}>
                {service.goodFit.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <div className={styles.card}>
              <span className={styles.badge}>ミスマッチ防止のため明記</span>
              <h3 className={styles.cardTitle}>向いていないケース</h3>
              <ul className={styles.bulletList}>
                {service.notGoodFit.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section
        className={`${styles.section} ${styles.sectionWhite}`}
        aria-labelledby="pricing-cases-title"
      >
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <p className={styles.sectionKicker}>02 / PRICING &amp; CASES</p>
            <h2 id="pricing-cases-title" className={styles.sectionTitle}>
              料金目安と関連する導入事例・支援モデル
            </h2>
          </div>

          {service.slug === "ai" ? (
            <div className={styles.cardTint} style={{ marginBottom: 32 }}>
              <span className={styles.badge}>{AI_STANDARD_PRICING.planName}</span>
              <dl className={styles.dlTable}>
                <div className={styles.dlRow}>
                  <dt>対象範囲</dt>
                  <dd>{AI_STANDARD_PRICING.scope}</dd>
                </div>
                <div className={styles.dlRow}>
                  <dt>契約期間</dt>
                  <dd>{AI_STANDARD_PRICING.duration}</dd>
                </div>
                <div className={styles.dlRow}>
                  <dt>月額料金</dt>
                  <dd style={{ fontWeight: 700 }}>
                    {AI_STANDARD_PRICING.monthlyFee}
                  </dd>
                </div>
                <div className={styles.dlRow}>
                  <dt>初期費用</dt>
                  <dd>{AI_STANDARD_PRICING.initialFee}</dd>
                </div>
                <div className={styles.dlRow}>
                  <dt>お支払い条件</dt>
                  <dd>{AI_STANDARD_PRICING.payment}</dd>
                </div>
              </dl>
              <p style={{ fontSize: 13, color: "var(--muted)", margin: 0 }}>
                ※ {AI_STANDARD_PRICING.note}
              </p>
            </div>
          ) : (
            <div className={styles.cardTint} style={{ marginBottom: 32 }}>
              <h3 className={styles.cardTitle}>料金・ご契約の目安</h3>
              <p className={styles.cardBody} style={{ color: "var(--ink)" }}>
                {service.pricingSummary}
              </p>
            </div>
          )}

          <div className={styles.grid2}>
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
                    この事例モデルの詳細を見る →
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
        serviceParam={service.slug}
        heading={`${service.label}の進め方・費用感を無料でご相談いただけます`}
        body="自社の現状資料や業務フローに当てはめた場合、どこから着手するのが最も現実的かを初回無料相談で整理します。"
      />

      <section className={styles.section} aria-labelledby="steps-faq-title">
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <p className={styles.sectionKicker}>03 / FLOW &amp; FAQ</p>
            <h2 id="steps-faq-title" className={styles.sectionTitle}>
              ご利用の流れとよくあるご質問
            </h2>
          </div>

          <div className={styles.grid4} style={{ marginBottom: 42 }}>
            {service.steps.map((step, index) => (
              <article key={step.title} className={styles.card}>
                <span className={styles.badge}>STEP 0{index + 1}</span>
                <h3 style={{ fontSize: 16.5, margin: 0 }}>{step.title}</h3>
                <p className={styles.cardBody}>
                  {step.body}
                  {index === 0 && (
                    <>
                      {" "}
                      まずは
                      <Link
                        href={`/contact?service=${service.slug}`}
                        className={styles.inlineTextLink}
                      >
                        無料相談フォーム
                      </Link>
                      よりご連絡ください。
                    </>
                  )}
                </p>
              </article>
            ))}
          </div>

          <h3 style={{ fontSize: 22, marginBottom: 16 }}>
            商談時によくいただくご質問
          </h3>
          <FaqAccordion faqs={service.faqs} />
        </div>
      </section>

      <section
        className={`${styles.section} ${styles.sectionTint}`}
        aria-labelledby="cross-links-title"
      >
        <div className={styles.container}>
          <h2
            id="cross-links-title"
            className={styles.sectionTitle}
            style={{ marginBottom: 24 }}
          >
            関連ページ（テーマ別・地域別／コラム／他サービス）
          </h2>

          <div className={styles.grid3}>
            <div className={styles.card}>
              <h3 className={styles.cardTitle}>テーマ別・対応エリア別</h3>
              <ul className={styles.commonLinksList}>
                {relatedSolutions.map((sol) => (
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

            <div className={styles.card}>
              <h3 className={styles.cardTitle}>その他の事業・サービス</h3>
              <ul className={styles.commonLinksList}>
                {otherServices.map((item) => (
                  <li key={item.slug}>
                    <Link href={item.href} className={styles.inlineTextLink}>
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <CtaBanner variant="final" serviceParam={service.slug} />
    </BlueprintShell>
  );
}
