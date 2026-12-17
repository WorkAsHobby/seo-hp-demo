import Link from "next/link";
import { BlueprintShell } from "@/components/blueprint/blueprint-shell";
import { BreadcrumbNav } from "@/components/blueprint/breadcrumb-nav";
import { CtaBanner } from "@/components/blueprint/cta-banner";
import { FaqAccordion } from "@/components/blueprint/faq-accordion";
import styles from "@/components/blueprint/blueprint.module.css";
import {
  breadcrumbJsonLd,
  faqJsonLd,
  organizationJsonLd,
  serviceJsonLd,
} from "@/lib/blueprint/json-ld";
import {
  AI_STANDARD_PRICING,
  CASE_STUDIES,
  COLUMN_ARTICLES,
  PLACEHOLDER_BADGE,
  SERVICES_DATA,
  SOLUTION_PAGES,
  TOP_FAQS,
} from "@/lib/blueprint/site-data";
import { renewalMetadata } from "@/lib/renewal-metadata";

export const metadata = renewalMetadata(
  "サービス一覧・標準料金案内",
  "株式会社WorkAsHobbyの4事業（AI活用支援・営業組織づくり・副業人材マッチング/BPO・副業支援）の提供範囲と標準料金（月額16.5万円税込〜）をご案内します。",
  "/services",
);

export default function ServicesHubPage() {
  const breadcrumbs = [
    { name: "ホーム", path: "/" },
    { name: "サービス一覧・料金", path: "/services" },
  ] as const;

  const jsonLd = [
    organizationJsonLd(),
    breadcrumbJsonLd(breadcrumbs),
    serviceJsonLd({
      name: "WorkAsHobby 法人向けAI活用支援・営業組織構築サービス",
      description:
        "AI業務実装支援を主軸に、営業組織づくり・研修、副業人材マッチング・BPO、副業支援プログラムを提供。",
      path: "/services",
      serviceType: "BtoB AI Implementation & Sales Enablement",
      priceText: `${AI_STANDARD_PRICING.monthlyFee} / ${AI_STANDARD_PRICING.initialFee}`,
    }),
    faqJsonLd(TOP_FAQS),
  ];

  return (
    <BlueprintShell jsonLd={jsonLd}>
      <BreadcrumbNav entries={breadcrumbs} />

      <section className={styles.hero} aria-labelledby="services-hub-title">
        <div className={styles.container}>
          <span className={styles.eyebrow}>SERVICES &amp; PRICING</span>
          <h1 id="services-hub-title" className={styles.heroTitle}>
            サービス一覧・標準料金案内
          </h1>
          <div className={styles.aiSummaryBox}>
            <p className={styles.aiSummaryLabel}>提供領域の全体像</p>
            <p className={styles.aiSummaryText}>
              株式会社WorkAsHobbyは、主事業の「AI活用支援（業務実装・コンサルティング）」を中心に、「営業組織づくり・研修」「副業人材マッチング・BPO」「副業支援プログラム」の4領域を展開しています。いずれも提案資料だけで終わらせず、現場で使い続けられる仕組みと運用手順を残すことを基本方針としています。
            </p>
          </div>
          <div className={styles.ctaGroup}>
            <Link href="/contact" className={styles.ctaButton}>
              自社に合う支援を無料相談する
            </Link>
            <Link href="/why-wah" className={styles.secondaryButton}>
              選ばれる理由を見る
            </Link>
          </div>
        </div>
      </section>

      <section className={styles.section} aria-labelledby="four-services-title">
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <p className={styles.sectionKicker}>01 / FOUR BUSINESS FIELDS</p>
            <h2 id="four-services-title" className={styles.sectionTitle}>
              4つの事業領域
            </h2>
          </div>

          <div className={styles.grid2}>
            {SERVICES_DATA.map((service) => (
              <article key={service.slug} className={styles.card}>
                <span className={styles.badge}>
                  {service.number} / {service.audience}
                </span>
                <h3 className={styles.cardTitle}>{service.label}</h3>
                <p className={styles.cardBody}>{service.summary}</p>
                <ul className={styles.bulletList}>
                  {service.deliverables.map((item) => (
                    <li key={item.title}>{item.title}</li>
                  ))}
                </ul>
                <p
                  style={{
                    fontSize: 13.5,
                    color: "var(--deep)",
                    margin: "4px 0 0",
                    paddingTop: 10,
                    borderTop: "1px solid var(--tint)",
                  }}
                >
                  <strong>料金目安：</strong>
                  {service.pricingSummary}
                </p>
                <div
                  style={{
                    display: "flex",
                    gap: 16,
                    flexWrap: "wrap",
                    marginTop: "auto",
                    paddingTop: 8,
                  }}
                >
                  <Link href={service.href} className={styles.inlineTextLink}>
                    詳細ページを見る →
                  </Link>
                  <Link
                    href={`/contact?service=${service.slug}`}
                    className={styles.inlineTextLink}
                  >
                    この事業を相談する
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        className={`${styles.section} ${styles.sectionWhite}`}
        aria-labelledby="standard-pricing-title"
      >
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <p className={styles.sectionKicker}>02 / STANDARD PRICING</p>
            <h2 id="standard-pricing-title" className={styles.sectionTitle}>
              主事業：AI業務実装支援の標準料金（全額税込）
            </h2>
          </div>

          <div className={styles.cardTint}>
            <span className={styles.badge}>{AI_STANDARD_PRICING.planName}</span>
            <dl className={styles.dlTable}>
              <div className={styles.dlRow}>
                <dt>対象範囲</dt>
                <dd>{AI_STANDARD_PRICING.scope}</dd>
              </div>
              <div className={styles.dlRow}>
                <dt>基本期間</dt>
                <dd>{AI_STANDARD_PRICING.duration}</dd>
              </div>
              <div className={styles.dlRow}>
                <dt>月額料金</dt>
                <dd style={{ fontWeight: 700, fontSize: 17 }}>
                  {AI_STANDARD_PRICING.monthlyFee}
                </dd>
              </div>
              <div className={styles.dlRow}>
                <dt>初期費用</dt>
                <dd>{AI_STANDARD_PRICING.initialFee}</dd>
              </div>
              <div className={styles.dlRow}>
                <dt>お支払い方法</dt>
                <dd>{AI_STANDARD_PRICING.payment}</dd>
              </div>
            </dl>
            <p style={{ fontSize: 13, color: "var(--muted)", margin: 0 }}>
              ※ {AI_STANDARD_PRICING.note}
            </p>
          </div>
        </div>
      </section>

      <CtaBanner
        variant="mid"
        heading="複数事業の組み合わせや、1業務の優先度整理もお気軽にご相談ください"
        body="AI活用支援と営業組織づくりを同時に進めるご提案など、貴社の体制に合わせた現実的な見積・進行案を作成します。"
      />

      <section className={styles.section} aria-labelledby="related-hub-title">
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <p className={styles.sectionKicker}>03 / SOLUTIONS, CASES &amp; COLUMN</p>
            <h2 id="related-hub-title" className={styles.sectionTitle}>
              テーマ別・地域別支援／導入事例／関連コラム
            </h2>
          </div>

          <div className={styles.grid3}>
            <div className={styles.card}>
              <h3 className={styles.cardTitle}>テーマ別・地域別ページ</h3>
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
              <h3 className={styles.cardTitle}>導入事例（3枠）</h3>
              <ul className={styles.commonLinksList}>
                {CASE_STUDIES.map((item) => (
                  <li key={item.slug}>
                    <Link
                      href={`/cases/${item.slug}`}
                      className={styles.inlineTextLink}
                    >
                      {item.title}
                    </Link>
                  </li>
                ))}
              </ul>
              <span className={styles.placeholderBadge}>{PLACEHOLDER_BADGE}</span>
            </div>

            <div className={styles.card}>
              <h3 className={styles.cardTitle}>選定・実務コラム</h3>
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

          <div style={{ marginTop: 40 }}>
            <h3 style={{ fontSize: 22, marginBottom: 16 }}>よくあるご質問</h3>
            <FaqAccordion faqs={TOP_FAQS} />
          </div>
        </div>
      </section>

      <CtaBanner variant="final" />
    </BlueprintShell>
  );
}
