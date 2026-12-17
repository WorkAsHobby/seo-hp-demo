import Image from "next/image";
import Link from "next/link";
import { BlueprintShell } from "@/components/blueprint/blueprint-shell";
import { CtaBanner } from "@/components/blueprint/cta-banner";
import { CustomerVoiceGrid } from "@/components/blueprint/customer-voice-grid";
import { FaqAccordion } from "@/components/blueprint/faq-accordion";
import { RepresentativeCard } from "@/components/blueprint/representative-card";
import styles from "@/components/blueprint/blueprint.module.css";
import {
  faqJsonLd,
  organizationJsonLd,
  websiteJsonLd,
} from "@/lib/blueprint/json-ld";
import {
  AI_STANDARD_PRICING,
  CASE_STUDIES,
  COLUMN_ARTICLES,
  FV_AI_SUMMARY,
  PLACEHOLDER_BADGE,
  SERVICES_DATA,
  SOLUTION_PAGES,
  TOP_FAQS,
} from "@/lib/blueprint/site-data";
import { assetPath } from "@/lib/constants";
import { renewalMetadata } from "@/lib/renewal-metadata";

export const metadata = renewalMetadata(
  "法人向けAI活用支援・営業組織構築",
  "東京都品川区の株式会社WorkAsHobbyは、法人向けAI業務実装支援と営業組織構築の実装パートナー。1業務から現場定着・効果検証まで伴走。初回無料相談受付中。",
  "/",
);

const TOP_FLOW_STEPS = [
  {
    title: "初回無料相談（オンライン／対面）",
    body: "現在の業務フローや困っている作業を伺い、AI活用の優先度と現実的な進め方を整理します。",
  },
  {
    title: "対象業務の整理・完成条件の合意",
    body: "普段の資料・工程・確認箇所を確認し、取り組む1業務と効果指標を着手前に揃えます。",
  },
  {
    title: "仕組みの構築・現場試行",
    body: "プロンプト・型・業務連携を実装し、実務データで試しながら使いやすさと精度を調整します。",
  },
  {
    title: "定着・効果確認・自走引継ぎ",
    body: "手順書と実務トレーニングを整え、準備〜確認までの工数や手戻り変化を確かめます。",
  },
] as const;

export default function HomePage() {
  const jsonLd = [
    organizationJsonLd(),
    websiteJsonLd(),
    faqJsonLd(TOP_FAQS),
  ];

  return (
    <BlueprintShell jsonLd={jsonLd}>
      {/* 1. FV: H1 + AI向け概要 + 第1CTA */}
      <section className={styles.hero} aria-labelledby="home-hero-title">
        <div className={styles.container}>
          <div className={styles.heroGrid}>
            <div>
              <span className={styles.eyebrow}>
                法人向けAI活用支援・営業組織構築｜実装パートナー
              </span>
              <h1 id="home-hero-title" className={styles.heroTitle}>
                法人向けAI活用支援で、
                <br />
                現場が動き続ける事業の成果へ。
              </h1>

              <div className={styles.aiSummaryBox}>
                <p className={styles.aiSummaryLabel}>
                  WorkAsHobbyの事業概要（対象・強み・標準条件）
                </p>
                <p className={styles.aiSummaryText}>{FV_AI_SUMMARY}</p>
              </div>

              <div className={styles.ctaGroup}>
                <Link href="/contact" className={styles.ctaButton}>
                  無料相談を申し込む
                </Link>
                <Link href="/services" className={styles.secondaryButton}>
                  サービス・標準料金を見る
                </Link>
              </div>

              <div className={styles.heroMetaRow}>
                <span>✓ 初回相談無料（営業勧誘なし）</span>
                <span>✓ 東京・首都圏の対面相談／全国オンライン対応</span>
                <span>✓ 1業務から段階着手可能</span>
              </div>
            </div>

            <div className={styles.heroVisualCard}>
              <div className={styles.heroVisualImageWrap}>
                <Image
                  src={assetPath("/images/renewal/working-together.webp")}
                  alt="業務フローとAI実装を現場と並走して設計するイメージ"
                  fill
                  priority
                  sizes="(max-width: 980px) 100vw, 40vw"
                />
              </div>
              <div className={styles.heroVisualBody}>
                <p className={styles.heroVisualTitle}>
                  AI業務実装スタンダード（標準条件）
                </p>
                <ul className={styles.heroVisualList}>
                  <li>・対象範囲：{AI_STANDARD_PRICING.scope}</li>
                  <li>・契約期間：{AI_STANDARD_PRICING.duration}</li>
                  <li>・月額料金：{AI_STANDARD_PRICING.monthlyFee}</li>
                  <li>・初期費用：{AI_STANDARD_PRICING.initialFee}</li>
                </ul>
                <div style={{ marginTop: 12 }}>
                  <Link href="/ai" className={styles.inlineTextLink}>
                    AI活用支援の詳細を見る →
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. 対象・支援内容 + 選ばれる理由 + 向いている/向いていない企業 */}
      <section className={styles.section} aria-labelledby="home-services-title">
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <p className={styles.sectionKicker}>01 / SERVICES &amp; FIT</p>
            <h2 id="home-services-title" className={styles.sectionTitle}>
              AI実装を軸に、売上・コスト・時間を変える4つの支援
            </h2>
            <p className={styles.sectionLead}>
              単発のツール導入や座学研修ではなく、普段の業務資料と確認プロセスへ組み込み、チームで使い続けられる仕組みまで伴走します。
            </p>
          </div>

          <div className={styles.grid2}>
            {SERVICES_DATA.map((service) => (
              <article key={service.slug} className={styles.card}>
                <span className={styles.badge}>
                  {service.number} / {service.audience}
                </span>
                <h3 className={styles.cardTitle}>{service.label}</h3>
                <p className={styles.cardBody}>{service.summary}</p>
                <p style={{ fontSize: 13, color: "var(--deep)", margin: 0 }}>
                  <strong>目安：</strong>
                  {service.pricingSummary}
                </p>
                <div style={{ marginTop: "auto", paddingTop: 6 }}>
                  <Link href={service.href} className={styles.inlineTextLink}>
                    {service.label}の詳細を見る →
                  </Link>
                </div>
              </article>
            ))}
          </div>

          <div className={styles.grid2} style={{ marginTop: 28 }}>
            <div className={styles.cardTint}>
              <span className={styles.badge}>相性の良い企業</span>
              <h3 className={styles.cardTitle}>
                WorkAsHobbyが特に力を発揮できるご依頼
              </h3>
              <ul className={styles.checkList}>
                <li>
                  <span className={styles.checkMark} aria-hidden="true">
                    ✓
                  </span>
                  <span>
                    社内の実務資料・業務手順を共有しながら、1業務ずつ確実に定着させたい中堅・中小企業
                  </span>
                </li>
                <li>
                  <span className={styles.checkMark} aria-hidden="true">
                    ✓
                  </span>
                  <span>
                    AI活用と営業プロセス整理・手順書整備を現場目線で同時に進めたい企業
                  </span>
                </li>
                <li>
                  <span className={styles.checkMark} aria-hidden="true">
                    ✓
                  </span>
                  <span>
                    東京・首都圏での対面ヒアリングや、オンラインでの機動的な伴走を求める責任者様
                  </span>
                </li>
              </ul>
            </div>

            <div className={styles.card}>
              <span className={styles.badge}>ミスマッチ防止のため明示</span>
              <h3 className={styles.cardTitle}>
                ご期待に添いにくいケース（向いていないご依頼）
              </h3>
              <ul className={styles.bulletList}>
                <li>
                  業務内容や元資料の共有なしに、丸投げで全自動システムだけを求める場合
                </li>
                <li>
                  現場の確認・運用変更を一切伴わずに、確実な売上保証や成果報酬だけを求める場合
                </li>
                <li>
                  大規模な独自AIモデル研究開発（スクラッチR&amp;D）のみを目的とする場合
                </li>
              </ul>
              <div style={{ marginTop: "auto" }}>
                <Link href="/why-wah" className={styles.inlineTextLink}>
                  他社タイプとの比較・選ばれる理由を詳しく見る →
                </Link>
              </div>
            </div>
          </div>

          <div style={{ marginTop: 28 }}>
            <RepresentativeCard />
          </div>
        </div>
      </section>

      {/* 3. 実績・導入事例（3枠）＋ お客様の声枠 */}
      <section
        className={`${styles.section} ${styles.sectionWhite}`}
        aria-labelledby="home-cases-title"
      >
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <p className={styles.sectionKicker}>02 / CASE STUDIES</p>
            <h2 id="home-cases-title" className={styles.sectionTitle}>
              導入事例・支援モデル（3枠）
            </h2>
            <p className={styles.sectionLead}>
              支援の進め方と成果物イメージを1件ずつ個別ページに整理しています。実案件の企業名・定量数値は、顧客確認・掲載許諾を得た一次情報のみを公開前に差し替えます（
              {PLACEHOLDER_BADGE}）。
            </p>
          </div>

          <div className={styles.grid3}>
            {CASE_STUDIES.map((item) => (
              <article key={item.slug} className={styles.card}>
                <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                  <span className={styles.badge}>{item.category}</span>
                  <span className={styles.placeholderBadge}>
                    {PLACEHOLDER_BADGE}
                  </span>
                </div>
                <h3 className={styles.cardTitle}>{item.title}</h3>
                <p className={styles.cardBody}>{item.summary}</p>
                <p
                  style={{
                    fontSize: 12.5,
                    color: "var(--muted)",
                    margin: 0,
                    paddingTop: 6,
                    borderTop: "1px solid var(--tint)",
                  }}
                >
                  確認指標例：{item.expectedKpis.join(" / ")}
                </p>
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

          <div style={{ marginTop: 20 }}>
            <Link href="/cases" className={styles.secondaryButton}>
              導入事例一覧を見る
            </Link>
          </div>

          <CustomerVoiceGrid />
        </div>
      </section>

      {/* 第2CTA（実績・事例直後） */}
      <CtaBanner
        variant="mid"
        heading="自社業務にAIをどう組み込めるか、まずは30〜60分で整理しませんか？"
        body="「どの業務が費用対効果が高いか」「既存のツールでどこまでできるか」を、実務目線で率直にお伝えします。"
      />

      {/* 4. テーマ別・地域別 拡張ページ案内 */}
      <section className={styles.section} aria-labelledby="home-solutions-title">
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <p className={styles.sectionKicker}>03 / SOLUTIONS BY THEME &amp; AREA</p>
            <h2 id="home-solutions-title" className={styles.sectionTitle}>
              課題テーマ別・対応エリア別の支援ページ
            </h2>
            <p className={styles.sectionLead}>
              WorkAsHobbyの実態と支援体制に合わせ、ご相談の多いテーマ・対応エリアごとの専用ページを用意しています。
            </p>
          </div>
          <div className={styles.grid2}>
            {SOLUTION_PAGES.map((sol) => (
              <article key={sol.slug} className={styles.cardTint}>
                <span className={styles.badge}>{sol.kind}</span>
                <h3 className={styles.cardTitle}>{sol.h1}</h3>
                <p className={styles.cardBody}>{sol.lead}</p>
                <div style={{ marginTop: "auto" }}>
                  <Link href={sol.href} className={styles.inlineTextLink}>
                    専用ページで詳しく見る →
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. ご利用の流れ・標準料金・FAQ */}
      <section
        className={`${styles.section} ${styles.sectionTint}`}
        aria-labelledby="home-flow-faq-title"
      >
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <p className={styles.sectionKicker}>04 / FLOW, PRICING &amp; FAQ</p>
            <h2 id="home-flow-faq-title" className={styles.sectionTitle}>
              ご利用の流れ・標準料金・よくあるご質問
            </h2>
          </div>

          <div className={styles.grid4} style={{ marginBottom: 36 }}>
            {TOP_FLOW_STEPS.map((step, index) => (
              <article key={step.title} className={styles.card}>
                <span className={styles.badge}>STEP 0{index + 1}</span>
                <h3 style={{ fontSize: 16, margin: 0 }}>{step.title}</h3>
                <p className={styles.cardBody}>
                  {step.body}
                  {index === 0 && (
                    <>
                      {" "}
                      まずは
                      <Link href="/contact" className={styles.inlineTextLink}>
                        無料相談フォームからお問い合わせください
                      </Link>
                      。
                    </>
                  )}
                </p>
              </article>
            ))}
          </div>

          <div className={styles.card} style={{ marginBottom: 36 }}>
            <span className={styles.badge}>{AI_STANDARD_PRICING.planName}</span>
            <h3 className={styles.cardTitle}>標準料金の目安（全額税込）</h3>
            <dl className={styles.dlTable}>
              <div className={styles.dlRow}>
                <dt>対象範囲・期間</dt>
                <dd>
                  {AI_STANDARD_PRICING.scope} ／ {AI_STANDARD_PRICING.duration}
                </dd>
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
                <dt>お支払い方法</dt>
                <dd>{AI_STANDARD_PRICING.payment}</dd>
              </div>
            </dl>
            <p style={{ fontSize: 13, color: "var(--muted)", margin: 0 }}>
              ※ {AI_STANDARD_PRICING.note}
            </p>
          </div>

          <h3 style={{ fontSize: 22, marginBottom: 16 }}>
            初回商談でよくいただくご質問（FAQ）
          </h3>
          <FaqAccordion faqs={TOP_FAQS} />
        </div>
      </section>

      {/* 6. 最新コラム（顕在層向け解説記事） */}
      <section className={styles.section} aria-labelledby="home-column-title">
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <p className={styles.sectionKicker}>05 / COLUMN</p>
            <h2 id="home-column-title" className={styles.sectionTitle}>
              AI業務実装・営業組織構築コラム
            </h2>
            <p className={styles.sectionLead}>
              支援会社の選び方、AI定着の設計手順、営業プレイブックづくりなど、実務判断に役立つ記事を公開しています。
            </p>
          </div>

          <div className={styles.grid3}>
            {COLUMN_ARTICLES.map((article) => (
              <article key={article.slug} className={styles.card}>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    gap: 8,
                  }}
                >
                  <span className={styles.badge}>{article.category}</span>
                  <time
                    dateTime={article.publishedAt}
                    style={{ fontSize: 12, color: "var(--muted)" }}
                  >
                    {article.publishedAt}
                  </time>
                </div>
                <h3 className={styles.cardTitle}>{article.title}</h3>
                <p className={styles.cardBody}>{article.lead}</p>
                <div style={{ marginTop: "auto" }}>
                  <Link
                    href={`/column/${article.slug}`}
                    className={styles.inlineTextLink}
                  >
                    記事を読む →
                  </Link>
                </div>
              </article>
            ))}
          </div>

          <div style={{ marginTop: 22 }}>
            <Link href="/column" className={styles.secondaryButton}>
              コラム一覧を見る
            </Link>
          </div>
        </div>
      </section>

      {/* 第3CTA（ページ末尾） */}
      <CtaBanner variant="final" />
    </BlueprintShell>
  );
}
