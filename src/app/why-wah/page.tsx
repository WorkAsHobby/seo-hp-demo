import Link from "next/link";
import { BlueprintShell } from "@/components/blueprint/blueprint-shell";
import { BreadcrumbNav } from "@/components/blueprint/breadcrumb-nav";
import { CtaBanner } from "@/components/blueprint/cta-banner";
import { CustomerVoiceGrid } from "@/components/blueprint/customer-voice-grid";
import { FaqAccordion } from "@/components/blueprint/faq-accordion";
import { RepresentativeCard } from "@/components/blueprint/representative-card";
import styles from "@/components/blueprint/blueprint.module.css";
import {
  breadcrumbJsonLd,
  faqJsonLd,
  organizationJsonLd,
} from "@/lib/blueprint/json-ld";
import {
  CASE_STUDIES,
  PLACEHOLDER_BADGE,
  WHY_WAH_COMPARISON,
} from "@/lib/blueprint/site-data";
import { renewalMetadata } from "@/lib/renewal-metadata";

export const metadata = renewalMetadata(
  "WorkAsHobbyが選ばれる理由・他社比較",
  "ツール導入代行・単発研修・大手戦略コンサルとWorkAsHobbyの違いを徹底比較。現場定着まで伴走する実装体制、相性の良い企業／向いていない企業を明示します。",
  "/why-wah",
);

const WHY_FAQS = [
  {
    question: "大手コンサルティング会社と比べた強みは何ですか？",
    answer:
      "構想レポート納品で終わらず、実際の元資料を使ったプロンプト・型・業務連携の構築から、現場担当者の手順書整備と自走引継ぎまでを一気通貫かつ中堅・中小企業でも着手しやすい標準条件（1業務・基本6か月・月額165,000円税込〜）で支援できる点です。",
  },
  {
    question: "単発の生成AI研修会社とはどう違いますか？",
    answer:
      "一般的なプロンプト演習ではなく、貴社の具体的な1業務を選び、入力元・確認基準・修正手順を含めて業務フロー自体へ組み込むため、「研修後に使われなくなる」状態を防ぎます。",
  },
  {
    question: "営業組織構築とAI活用支援を両方提供している理由は何ですか？",
    answer:
      "AIは「業務の型」が整っていない状態では効果が出にくいためです。代表の営業・事業運営の現場経験をもとに、業務整理とAI実装を同時に行えることが定着の速さにつながっています。",
  },
] as const;

export default function WhyWahPage() {
  const breadcrumbs = [
    { name: "ホーム", path: "/" },
    { name: "選ばれる理由", path: "/why-wah" },
  ] as const;

  const jsonLd = [
    organizationJsonLd(),
    breadcrumbJsonLd(breadcrumbs),
    faqJsonLd(WHY_FAQS),
  ];

  return (
    <BlueprintShell jsonLd={jsonLd}>
      <BreadcrumbNav entries={breadcrumbs} />

      <section className={styles.hero} aria-labelledby="why-hero-title">
        <div className={styles.container}>
          <span className={styles.eyebrow}>WHY WORKASHOBBY</span>
          <h1 id="why-hero-title" className={styles.heroTitle}>
            WorkAsHobbyが選ばれる理由：
            <br />
            コンサルで終わらせない、業務実装パートナー
          </h1>
          <div className={styles.aiSummaryBox}>
            <p className={styles.aiSummaryLabel}>WAHの立ち位置とこだわり</p>
            <p className={styles.aiSummaryText}>
              WorkAsHobbyは「AIを入れただけ」「研修を受けただけ」「提案書をもらっただけ」で止まってしまう現場の壁を越えるために生まれた実装パートナーです。普段の元資料と仕事の流れに入り込み、AIに任せる工程と人が確認する境界を設計し、担当者が自走して業務を終えられる状態まで伴走します。
            </p>
          </div>
          <div className={styles.ctaGroup}>
            <Link href="/contact" className={styles.ctaButton}>
              無料相談で相性を確認する
            </Link>
            <Link href="/services" className={styles.secondaryButton}>
              サービス・標準料金を見る
            </Link>
          </div>
        </div>
      </section>

      <section className={styles.section} aria-labelledby="comparison-title">
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <p className={styles.sectionKicker}>01 / COMPARISON</p>
            <h2 id="comparison-title" className={styles.sectionTitle}>
              他社支援タイプとの違い（比較表）
            </h2>
            <p className={styles.sectionLead}>
              どのタイプの支援会社が適しているかは、貴社の現在地によって異なります。目的とのズレを防ぐため、一般的な支援タイプごとの違いを整理しました。
            </p>
          </div>

          <div className={styles.tableWrap}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th scope="col">比較軸</th>
                  <th scope="col" className={styles.tableHighlightCol}>
                    WorkAsHobby（業務実装パートナー）
                  </th>
                  <th scope="col">汎用ツール導入代行</th>
                  <th scope="col">単発AI研修会社</th>
                  <th scope="col">大手戦略コンサル</th>
                </tr>
              </thead>
              <tbody>
                {WHY_WAH_COMPARISON.map((row) => (
                  <tr key={row.axis}>
                    <th scope="row">{row.axis}</th>
                    <td className={styles.tableHighlightCol}>{row.wah}</td>
                    <td>{row.toolVendor}</td>
                    <td>{row.trainingFirm}</td>
                    <td>{row.largeConsult}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section
        className={`${styles.section} ${styles.sectionWhite}`}
        aria-labelledby="three-commitments-title"
      >
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <p className={styles.sectionKicker}>02 / THREE COMMITMENTS</p>
            <h2 id="three-commitments-title" className={styles.sectionTitle}>
              現場定着を実現する3つのこだわり
            </h2>
          </div>

          <div className={styles.grid3} style={{ marginBottom: 32 }}>
            <article className={styles.card}>
              <span className={styles.badge}>01 / 現場起点の業務理解</span>
              <h3 className={styles.cardTitle}>
                生成の速さではなく「準備〜確認までの総工数」を見る
              </h3>
              <p className={styles.cardBody}>
                AIの出力が一瞬でも、入力準備や手直しに時間がかかれば現場は楽になりません。開始時の資料から最終承認までを通して設計します。
              </p>
            </article>

            <article className={styles.card}>
              <span className={styles.badge}>02 / 1業務からの確実な定着</span>
              <h3 className={styles.cardTitle}>
                大風呂敷を広げず、1業務の「使える状態」を先に作る
              </h3>
              <p className={styles.cardBody}>
                全社構想に時間をかけすぎず、標準6か月で1業務を確実に動く形へ。成功体験と型を社内に残してから次の業務へ広げます。
              </p>
            </article>

            <article className={styles.card}>
              <span className={styles.badge}>03 / 誇張しない誠実な指標設計</span>
              <h3 className={styles.cardTitle}>
                根拠なき保証はせず、確認できる指標を着手前に合意
              </h3>
              <p className={styles.cardBody}>
                他社事例の数値を自社保証のように語ることはしません。対象業務の現状を測り、変化を一緒に検証・改善します。
              </p>
            </article>
          </div>

          <RepresentativeCard />

          <CustomerVoiceGrid />
        </div>
      </section>

      <CtaBanner
        variant="mid"
        heading="「自社にはどの支援タイプが合うか」の壁打ちから歓迎しています"
        body="相見積もりや検討初期の段階でも、対象業務と予算感をもとに最適な進め方を率直にお伝えします。"
      />

      <section className={styles.section} aria-labelledby="why-cases-faq-title">
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <p className={styles.sectionKicker}>03 / CASES &amp; FAQ</p>
            <h2 id="why-cases-faq-title" className={styles.sectionTitle}>
              関連する導入事例モデルとよくあるご質問
            </h2>
          </div>

          <div className={styles.grid3} style={{ marginBottom: 36 }}>
            {CASE_STUDIES.map((item) => (
              <article key={item.slug} className={styles.card}>
                <span className={styles.placeholderBadge}>
                  {PLACEHOLDER_BADGE}
                </span>
                <h3 className={styles.cardTitle}>{item.title}</h3>
                <p className={styles.cardBody}>{item.summary}</p>
                <Link
                  href={`/cases/${item.slug}`}
                  className={styles.inlineTextLink}
                >
                  事例モデルを見る →
                </Link>
              </article>
            ))}
          </div>

          <FaqAccordion faqs={WHY_FAQS} />
        </div>
      </section>

      <CtaBanner variant="final" />
    </BlueprintShell>
  );
}
