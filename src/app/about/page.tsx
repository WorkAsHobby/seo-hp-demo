import Link from "next/link";
import { BlueprintShell } from "@/components/blueprint/blueprint-shell";
import { BreadcrumbNav } from "@/components/blueprint/breadcrumb-nav";
import { CtaBanner } from "@/components/blueprint/cta-banner";
import { RepresentativeCard } from "@/components/blueprint/representative-card";
import styles from "@/components/blueprint/blueprint.module.css";
import {
  breadcrumbJsonLd,
  organizationJsonLd,
} from "@/lib/blueprint/json-ld";
import {
  ABOUT_AI_SUMMARY,
  AI_STANDARD_PRICING,
  REPRESENTATIVE_PROFILE,
} from "@/lib/blueprint/site-data";
import { COMPANY } from "@/lib/constants";
import { renewalMetadata } from "@/lib/renewal-metadata";

export const metadata = renewalMetadata(
  "会社概要・代表プロフィール",
  "株式会社WorkAsHobby（東京都品川区西五反田・2023年創業）の会社概要、代表取締役 小泉頌二郎の経歴、事業内容、料金・初期費用の考え方をご紹介します。",
  "/about",
);

const VALUES = [
  {
    number: "01",
    title: "実装まで、やりきる。",
    body: "考えたことを、現場で毎日使える形にする。戦略と実務をつなぎ、担当者が自走して業務を終えられるところまで向き合います。",
  },
  {
    number: "02",
    title: "速く、誠実に。",
    body: "小さく試し、実務の反応から学んで改善する。できないことや確認が必要な前提も率直に共有し、チームと一緒に前へ進みます。",
  },
  {
    number: "03",
    title: "成果に、向き合う。",
    body: "ツール導入や資料作成そのものを目的にしない。売上・コスト・時間にどんな変化が残るかを起点に支援を組み立てます。",
  },
] as const;

export default function AboutPage() {
  const breadcrumbs = [
    { name: "ホーム", path: "/" },
    { name: "会社概要", path: "/about" },
  ] as const;

  const jsonLd = [organizationJsonLd(), breadcrumbJsonLd(breadcrumbs)];

  return (
    <BlueprintShell jsonLd={jsonLd}>
      <BreadcrumbNav entries={breadcrumbs} />

      <section className={styles.hero} aria-labelledby="about-hero-title">
        <div className={styles.container}>
          <span className={styles.eyebrow}>COMPANY OVERVIEW / ABOUT US</span>
          <h1 id="about-hero-title" className={styles.heroTitle}>
            会社概要・代表プロフィール
          </h1>
          <div className={styles.aiSummaryBox}>
            <p className={styles.aiSummaryLabel}>
              株式会社WorkAsHobbyの概要（提供領域・強み・標準条件）
            </p>
            <p className={styles.aiSummaryText}>{ABOUT_AI_SUMMARY}</p>
          </div>
          <div className={styles.ctaGroup}>
            <Link href="/contact" className={styles.ctaButton}>
              無料相談・お問い合わせ
            </Link>
            <Link href="/why-wah" className={styles.secondaryButton}>
              選ばれる理由を見る
            </Link>
          </div>
        </div>
      </section>

      <section
        id="representative"
        className={styles.section}
        aria-labelledby="rep-section-title"
      >
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <p className={styles.sectionKicker}>01 / REPRESENTATIVE</p>
            <h2 id="rep-section-title" className={styles.sectionTitle}>
              代表プロフィール・経歴
            </h2>
          </div>

          <RepresentativeCard showAboutLink={false} />

          <div className={styles.card} style={{ marginTop: 24 }}>
            <h3 className={styles.cardTitle}>代表略歴（確認済み経歴）</h3>
            <dl className={styles.dlTable}>
              {REPRESENTATIVE_PROFILE.career.map((item) => (
                <div key={item.period} className={styles.dlRow}>
                  <dt>{item.period}</dt>
                  <dd>
                    <strong>{item.company}</strong>（{item.role}）
                    <br />
                    <span style={{ color: "var(--muted)" }}>{item.work}</span>
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <section
        className={`${styles.section} ${styles.sectionWhite}`}
        aria-labelledby="pricing-policy-title"
      >
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <p className={styles.sectionKicker}>02 / VALUES &amp; PRICING POLICY</p>
            <h2 id="pricing-policy-title" className={styles.sectionTitle}>
              大切にしている姿勢と、料金・初期費用の考え方
            </h2>
          </div>

          <div className={styles.grid3} style={{ marginBottom: 28 }}>
            {VALUES.map((val) => (
              <article key={val.number} className={styles.cardTint}>
                <span className={styles.badge}>VALUE {val.number}</span>
                <h3 className={styles.cardTitle}>{val.title}</h3>
                <p className={styles.cardBody}>{val.body}</p>
              </article>
            ))}
          </div>

          <div className={styles.card}>
            <span className={styles.badge}>料金・初期費用の考え方</span>
            <h3 className={styles.cardTitle}>{AI_STANDARD_PRICING.planName}</h3>
            <p className={styles.cardBody} style={{ color: "var(--ink)" }}>
              主事業のAI業務実装支援では、対象範囲と完成条件を着手前に合意し、分かりやすい標準条件でご案内しています。新規スタンダード（
              {AI_STANDARD_PRICING.scope}／{AI_STANDARD_PRICING.duration}）は
              <strong>{AI_STANDARD_PRICING.monthlyFee}</strong>、
              <strong>{AI_STANDARD_PRICING.initialFee}</strong>
              です（{AI_STANDARD_PRICING.payment}）。
            </p>
            <p style={{ fontSize: 13, color: "var(--muted)", margin: 0 }}>
              ※ {AI_STANDARD_PRICING.note}
            </p>
            <div>
              <Link href="/services" className={styles.inlineTextLink}>
                サービス一覧・料金の詳細を見る →
              </Link>
            </div>
          </div>
        </div>
      </section>

      <CtaBanner
        variant="mid"
        heading="会社・体制・対応エリアについてのご質問もお気軽にどうぞ"
        body="東京都品川区西五反田拠点での対面打ち合わせ、全国オンライン相談のいずれも対応しています。"
      />

      <section
        id="company"
        className={styles.section}
        aria-labelledby="company-info-title"
      >
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <p className={styles.sectionKicker}>03 / CORPORATE PROFILE</p>
            <h2 id="company-info-title" className={styles.sectionTitle}>
              法人基本情報
            </h2>
          </div>

          <div className={styles.card}>
            <dl className={styles.dlTable}>
              <div className={styles.dlRow}>
                <dt>会社名</dt>
                <dd>{COMPANY.name}</dd>
              </div>
              <div className={styles.dlRow}>
                <dt>代表者</dt>
                <dd>{COMPANY.ceo}</dd>
              </div>
              <div className={styles.dlRow}>
                <dt>創業</dt>
                <dd>2023年</dd>
              </div>
              <div className={styles.dlRow}>
                <dt>所在地</dt>
                <dd>{COMPANY.address}</dd>
              </div>
              <div className={styles.dlRow}>
                <dt>事業内容</dt>
                <dd>
                  <ul className={styles.commonLinksList} style={{ marginTop: 0 }}>
                    <li>
                      <Link href="/ai" className={styles.inlineTextLink}>
                        AI活用支援（主事業：AI業務実装・コンサルティング）
                      </Link>
                    </li>
                    <li>
                      <Link
                        href="/sales-enablement"
                        className={styles.inlineTextLink}
                      >
                        営業組織づくり・研修
                      </Link>
                    </li>
                    <li>
                      <Link
                        href="/services/staffing"
                        className={styles.inlineTextLink}
                      >
                        副業人材マッチング・BPO
                      </Link>
                    </li>
                    <li>
                      <Link
                        href="/services/bootcamp"
                        className={styles.inlineTextLink}
                      >
                        副業支援プログラム
                      </Link>
                    </li>
                  </ul>
                </dd>
              </div>
              <div className={styles.dlRow}>
                <dt>連絡先</dt>
                <dd>
                  メール：{COMPANY.emailDisplay}
                  <br />
                  電話：
                  <a
                    href={`tel:${COMPANY.tel}`}
                    className={styles.inlineTextLink}
                  >
                    {COMPANY.tel}
                  </a>
                </dd>
              </div>
              <div className={styles.dlRow}>
                <dt>お問い合わせ窓口</dt>
                <dd>
                  <Link href="/contact" className={styles.inlineTextLink}>
                    サービス導入のご相談（お客様専用フォーム）
                  </Link>
                  {" ／ "}
                  <Link href="/contact/sales" className={styles.inlineTextLink}>
                    営業・協業のご連絡（専用フォーム）
                  </Link>
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      <CtaBanner variant="final" />
    </BlueprintShell>
  );
}
