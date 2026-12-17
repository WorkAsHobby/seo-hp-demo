import Link from "next/link";
import { BlueprintShell } from "@/components/blueprint/blueprint-shell";
import { BreadcrumbNav } from "@/components/blueprint/breadcrumb-nav";
import styles from "@/components/blueprint/blueprint.module.css";
import {
  breadcrumbJsonLd,
  organizationJsonLd,
} from "@/lib/blueprint/json-ld";
import { COMPANY } from "@/lib/constants";
import { renewalMetadata } from "@/lib/renewal-metadata";

export const metadata = renewalMetadata(
  "プライバシーポリシー",
  "株式会社WorkAsHobbyにおける個人情報の取り扱いについて定めたプライバシーポリシー（プレビュー確認用ページ）です。",
  "/privacy",
);

const ARTICLES = [
  {
    title: "第1条（基本方針）",
    paragraphs: [
      `${COMPANY.name}（以下「当社」といいます）は、当社が提供するサービスおよび当社ウェブサイト（以下あわせて「本サービス」といいます）において取得する個人情報の重要性を認識し、個人情報の保護に関する法律その他の関係法令およびガイドラインを遵守します。`,
      "当社は、本ポリシーに従って個人情報を適正に取り扱い、その保護に努めます。",
    ],
  },
  {
    title: "第2条（取得する情報）",
    paragraphs: [
      "当社は、本サービスの提供にあたり、お問い合わせ・ご相談時にご入力いただく会社名、ご担当者名、メールアドレス、電話番号、ご相談内容、およびサービス提供の過程でご提供いただく資料・業務情報を取得します。",
      "なお、本プレビュー環境においては、フォームの外部送信機能は無効化されており、入力情報が外部サーバーへ送信・保存されることはありません。",
    ],
  },
  {
    title: "第3条（利用目的）",
    paragraphs: [
      "当社は、取得した個人情報を、（1）本サービスの提供・運営・改善、（2）お問い合わせ・ご相談への対応、（3）契約の締結・履行・管理および料金請求、（4）重要なお知らせの通知、（5）法令に基づく対応の目的の範囲内で利用します。",
    ],
  },
  {
    title: "第4条（第三者提供・安全管理措置）",
    paragraphs: [
      "当社は、法令に基づく場合を除き、ご本人の同意なく個人情報を第三者へ提供・販売しません。",
      "当社は、個人情報の漏えい、滅失または毀損の防止その他の安全管理のために必要かつ適切な措置を講じます。",
    ],
  },
  {
    title: "第5条（開示・訂正・利用停止およびお問い合わせ窓口）",
    paragraphs: [
      "ご本人は、当社が保有する自己の個人情報について、開示、訂正、利用停止等を請求することができます。お問い合わせは下記窓口までご連絡ください。",
    ],
  },
] as const;

export default function PrivacyPage() {
  const breadcrumbs = [
    { name: "ホーム", path: "/" },
    { name: "プライバシーポリシー", path: "/privacy" },
  ] as const;

  const jsonLd = [organizationJsonLd(), breadcrumbJsonLd(breadcrumbs)];

  return (
    <BlueprintShell jsonLd={jsonLd}>
      <section className={styles.subHero} aria-labelledby="privacy-title">
        <div className={styles.container}>
          <BreadcrumbNav entries={breadcrumbs} />
          <span className={styles.eyebrow}>Privacy Policy</span>
          <h1 id="privacy-title" className={styles.subHeroTitle}>
            プライバシーポリシー
          </h1>
          <p className={styles.subHeroLead}>
            当社における個人情報の取り扱い方針を定めています（公開前プレビュー確認用ページ）。
          </p>
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.container}>
          <div className={styles.card} style={{ padding: 28, gap: 22 }}>
            {ARTICLES.map((article) => (
              <article key={article.title} style={{ display: "grid", gap: 8 }}>
                <h2 style={{ fontSize: 18, margin: 0 }}>{article.title}</h2>
                {article.paragraphs.map((p) => (
                  <p key={p} className={styles.cardBody}>
                    {p}
                  </p>
                ))}
              </article>
            ))}

            <dl className={styles.dlTable}>
              <div className={styles.dlRow}>
                <dt>事業者名</dt>
                <dd>{COMPANY.name}</dd>
              </div>
              <div className={styles.dlRow}>
                <dt>所在地</dt>
                <dd>{COMPANY.address}</dd>
              </div>
              <div className={styles.dlRow}>
                <dt>窓口メールアドレス</dt>
                <dd>{COMPANY.emailDisplay}</dd>
              </div>
            </dl>

            <div className={styles.ctaGroup}>
              <Link href="/legal" className={styles.inlineTextLink}>
                特定商取引法に基づく表記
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
