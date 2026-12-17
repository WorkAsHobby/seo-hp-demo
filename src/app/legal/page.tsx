import Link from "next/link";
import { BlueprintShell } from "@/components/blueprint/blueprint-shell";
import { BreadcrumbNav } from "@/components/blueprint/breadcrumb-nav";
import styles from "@/components/blueprint/blueprint.module.css";
import {
  breadcrumbJsonLd,
  organizationJsonLd,
} from "@/lib/blueprint/json-ld";
import { AI_STANDARD_PRICING } from "@/lib/blueprint/site-data";
import { COMPANY } from "@/lib/constants";
import { renewalMetadata } from "@/lib/renewal-metadata";

export const metadata = renewalMetadata(
  "特定商取引法に基づく表記",
  "株式会社WorkAsHobbyが提供するサービスに関する、特定商取引法に基づく表記（プレビュー確認用ページ）です。",
  "/legal",
);

const LEGAL_ROWS = [
  { label: "販売事業者", body: COMPANY.name },
  { label: "運営統括責任者", body: COMPANY.ceo },
  { label: "所在地", body: COMPANY.address },
  { label: "電話番号", body: COMPANY.tel },
  { label: "メールアドレス", body: COMPANY.emailDisplay },
  {
    label: "販売価格（標準条件）",
    body: `${AI_STANDARD_PRICING.planName}（${AI_STANDARD_PRICING.scope}／${AI_STANDARD_PRICING.duration}）：${AI_STANDARD_PRICING.monthlyFee}、${AI_STANDARD_PRICING.initialFee}。その他のサービスおよび個別要件を伴う支援については、事前ヒアリングのうえ個別見積書にて提示します。`,
  },
  {
    label: "商品代金以外に必要な費用",
    body: "インターネット接続に必要な通信料、オンライン会議ツールの利用環境、ならびにカード分割決済を選択された場合の分割手数料はお客様のご負担となります。訪問を伴う場合の交通費等は事前見積にて確認します。",
  },
  {
    label: "お支払い方法・時期",
    body: "銀行振込・クレジットカード決済（分割可／分割手数料は先方負担）。支払時期・条件は個別契約書または請求書の定めに従います。",
  },
  {
    label: "役務の提供時期",
    body: "契約締結および着手条件の合意後、所定の開始日より役務提供を開始します。",
  },
  {
    label: "キャンセル・解約について",
    body: "役務提供の性質上、着手後のキャンセルおよび日割り精算による返金は原則として行っておりません。詳細は個別契約書および利用規約の定めに従います。",
  },
] as const;

export default function LegalPage() {
  const breadcrumbs = [
    { name: "ホーム", path: "/" },
    { name: "特定商取引法に基づく表記", path: "/legal" },
  ] as const;

  const jsonLd = [organizationJsonLd(), breadcrumbJsonLd(breadcrumbs)];

  return (
    <BlueprintShell jsonLd={jsonLd}>
      <section className={styles.subHero} aria-labelledby="legal-title">
        <div className={styles.container}>
          <BreadcrumbNav entries={breadcrumbs} />
          <span className={styles.eyebrow}>Legal Notice</span>
          <h1 id="legal-title" className={styles.subHeroTitle}>
            特定商取引法に基づく表記
          </h1>
          <p className={styles.subHeroLead}>
            特定商取引に関する法律第11条に基づく表示項目（公開前プレビュー確認用ページ）です。
          </p>
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.container}>
          <div className={styles.card} style={{ padding: 28, gap: 20 }}>
            <dl className={styles.dlTable}>
              {LEGAL_ROWS.map((row) => (
                <div key={row.label} className={styles.dlRow}>
                  <dt>{row.label}</dt>
                  <dd>{row.body}</dd>
                </div>
              ))}
            </dl>

            <div className={styles.ctaGroup}>
              <Link href="/privacy" className={styles.inlineTextLink}>
                プライバシーポリシー
              </Link>
              <Link href="/legal/terms" className={styles.inlineTextLink}>
                利用規約
              </Link>
              <Link href="/contact" className={styles.inlineTextLink}>
                無料相談・お問い合わせ
              </Link>
            </div>
          </div>
        </div>
      </section>
    </BlueprintShell>
  );
}
