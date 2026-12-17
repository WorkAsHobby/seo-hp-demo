import { BlueprintShell } from "@/components/blueprint/blueprint-shell";
import { CustomerContactForm } from "@/components/blueprint/customer-contact-form";
import { RepresentativeCard } from "@/components/blueprint/representative-card";
import styles from "@/components/blueprint/blueprint.module.css";
import {
  breadcrumbJsonLd,
  organizationJsonLd,
} from "@/lib/blueprint/json-ld";
import {
  AI_STANDARD_PRICING,
  PLACEHOLDER_BADGE,
} from "@/lib/blueprint/site-data";
import { COMPANY } from "@/lib/constants";
import { renewalMetadata } from "@/lib/renewal-metadata";

export const metadata = renewalMetadata(
  "無料相談・お問い合わせ（お客様専用）",
  "AI活用支援・営業組織づくり・副業人材活用の初回無料相談フォーム。必須項目は最小限・送信前の確認画面あり。通常1〜2営業日以内にご連絡します。",
  "/contact",
);

export default function ContactPage() {
  const breadcrumbs = [
    { name: "ホーム", path: "/" },
    { name: "無料相談・お問い合わせ", path: "/contact" },
  ] as const;

  const jsonLd = [organizationJsonLd(), breadcrumbJsonLd(breadcrumbs)];

  return (
    <BlueprintShell
      jsonLd={jsonLd}
      minimalChrome
      minimalNote="初回相談無料・営業勧誘なし"
    >
      <section
        className={styles.formCompactHero}
        aria-labelledby="contact-page-title"
      >
        <div className={styles.container}>
          <h1
            id="contact-page-title"
            className={styles.sectionTitle}
            style={{ fontSize: "clamp(22px, 2.4vw, 30px)" }}
          >
            無料相談・お問い合わせ（お客様専用）
          </h1>
          <p
            style={{
              fontSize: 14,
              color: "var(--muted)",
              margin: "6px 0 0",
              lineHeight: 1.7,
            }}
          >
            必須5項目のみ・確認画面あり（プレビュー確認専用／外部送信無効）。
          </p>
        </div>
      </section>

      <section className={styles.formPageSection}>
        <div className={styles.container}>
          <div className={styles.formLayoutGrid}>
            <div className={styles.formCard}>
              <CustomerContactForm />
            </div>

            <aside className={styles.formAside} aria-label="ご相談後の流れと安心情報">
              <div className={styles.cardTint}>
                <h2 style={{ fontSize: 16.5, margin: 0 }}>
                  送信後の流れ（3ステップ）
                </h2>
                <ol
                  style={{
                    margin: 0,
                    paddingLeft: 18,
                    display: "grid",
                    gap: 8,
                    fontSize: 13.5,
                    lineHeight: 1.7,
                  }}
                >
                  <li>内容を確認し、1〜2営業日以内に候補日をご連絡します。</li>
                  <li>
                    オンラインまたは対面（東京都品川区西五反田拠点／訪問）で30〜60分ヒアリングします。
                  </li>
                  <li>
                    優先業務の進め方・標準条件（{AI_STANDARD_PRICING.monthlyFee}
                    〜）または個別見積をご案内します。
                  </li>
                </ol>
              </div>

              <RepresentativeCard compact showAboutLink={false} />

              <div
                className={styles.card}
                data-placeholder-boundary="contact-aside-voice"
              >
                <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                  <span className={styles.badge}>ご相談企業からの声</span>
                  <span className={styles.placeholderBadge}>
                    {PLACEHOLDER_BADGE}
                  </span>
                </div>
                <p className={styles.cardBody} style={{ fontSize: 13.5 }}>
                  初回相談・導入支援に対する許諾済み顧客コメントを本番公開前に反映予定です（現在プレビュー確認段階）。
                </p>
              </div>

              <div className={styles.card}>
                <h2 style={{ fontSize: 15, margin: 0 }}>直接のご連絡先</h2>
                <p style={{ fontSize: 13.5, margin: 0, lineHeight: 1.8 }}>
                  {COMPANY.name}
                  <br />
                  メール：{COMPANY.emailDisplay}
                  <br />
                  電話：
                  <a
                    href={`tel:${COMPANY.tel}`}
                    className={styles.inlineTextLink}
                  >
                    {COMPANY.tel}
                  </a>
                </p>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </BlueprintShell>
  );
}
