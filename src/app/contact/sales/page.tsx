import { BlueprintShell } from "@/components/blueprint/blueprint-shell";
import { SalesContactForm } from "@/components/blueprint/sales-contact-form";
import styles from "@/components/blueprint/blueprint.module.css";
import {
  breadcrumbJsonLd,
  organizationJsonLd,
} from "@/lib/blueprint/json-ld";
import { renewalMetadata } from "@/lib/renewal-metadata";

export const metadata = renewalMetadata(
  "営業・協業・取材専用フォーム",
  "株式会社WorkAsHobbyへのパートナー提携・協業・営業提案・取材のご連絡専用フォームです。サービス導入をご検討中のお客様は通常のお問い合わせフォームをご利用ください。",
  "/contact/sales",
);

export default function SalesContactPage() {
  const breadcrumbs = [
    { name: "ホーム", path: "/" },
    { name: "お問い合わせ", path: "/contact" },
    { name: "営業・協業専用フォーム", path: "/contact/sales" },
  ] as const;

  const jsonLd = [organizationJsonLd(), breadcrumbJsonLd(breadcrumbs)];

  return (
    <BlueprintShell
      jsonLd={jsonLd}
      minimalChrome
      minimalNote="営業・協業・取材専用窓口"
      isSalesForm
    >
      <section
        className={styles.formCompactHero}
        aria-labelledby="sales-contact-title"
      >
        <div className={styles.container}>
          <h1
            id="sales-contact-title"
            className={styles.sectionTitle}
            style={{ fontSize: "clamp(22px, 2.4vw, 30px)" }}
          >
            営業・協業・取材専用フォーム
          </h1>
          <p
            style={{
              fontSize: 14,
              color: "var(--muted)",
              margin: "6px 0 0",
              lineHeight: 1.7,
            }}
          >
            お客様のご相談窓口と通知経路を分離しています（プレビュー確認専用／外部送信無効）。
          </p>
        </div>
      </section>

      <section className={styles.formPageSection}>
        <div className={styles.container}>
          <div className={styles.formLayoutGrid}>
            <div className={styles.formCard}>
              <SalesContactForm />
            </div>

            <aside className={styles.formAside} aria-label="営業・協業窓口のご案内">
              <div className={styles.cardTint}>
                <h2 style={{ fontSize: 16.5, margin: 0 }}>ご連絡にあたってのお願い</h2>
                <ul className={styles.bulletList} style={{ fontSize: 13.5 }}>
                  <li>
                    当社事業（AI活用支援・営業組織づくり）との具体的な接点を明記してください。
                  </li>
                  <li>
                    一斉送信・テンプレート営業等には返信いたしかねる場合があります。
                  </li>
                  <li>
                    本窓口からのご連絡は「【営業・協業】」件名で担当者へ振り分けられます。
                  </li>
                </ul>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </BlueprintShell>
  );
}
