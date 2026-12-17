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
  "利用規約",
  "株式会社WorkAsHobbyが提供するサービスの利用規約概要（プレビュー確認用ページ）です。",
  "/legal/terms",
);

const TERMS_SECTIONS = [
  {
    title: "1. 適用範囲",
    body: "本利用規約は、株式会社WorkAsHobbyが提供する法人向けAI活用支援、営業組織づくり・研修、副業人材マッチング・BPO、および個人向け副業支援プログラムの利用に関する基本条件を定めるものです。個別契約書・申込書に別段の定めがある場合は、当該個別条件が優先して適用されます。",
  },
  {
    title: "2. 役務の内容と範囲",
    body: "各支援の対象業務、完成条件、提供期間、成果物および料金条件は、着手前の合意書面または見積書にて明確に定めます。",
  },
  {
    title: "3. 機密保持と知的財産",
    body: "当社およびお客様は、本サービスの提供・利用を通じて知り得た相手方の業務上・技術上の機密情報を厳重に管理し、事前の承諾なく第三者へ開示・漏えいしません。",
  },
  {
    title: "4. プレビュー環境におけるご案内",
    body: "本サイトは公開前プレビュー確認用の静的デモページです。正式なお申し込み・ご契約時には最新のサービス別利用規約および個別契約条件をご提示いたします。",
  },
] as const;

export default function TermsPage() {
  const breadcrumbs = [
    { name: "ホーム", path: "/" },
    { name: "利用規約", path: "/legal/terms" },
  ] as const;

  const jsonLd = [organizationJsonLd(), breadcrumbJsonLd(breadcrumbs)];

  return (
    <BlueprintShell jsonLd={jsonLd}>
      <section className={styles.subHero} aria-labelledby="terms-title">
        <div className={styles.container}>
          <BreadcrumbNav entries={breadcrumbs} />
          <span className={styles.eyebrow}>Terms of Service</span>
          <h1 id="terms-title" className={styles.subHeroTitle}>
            利用規約
          </h1>
          <p className={styles.subHeroLead}>
            各サービスのご利用に関する基本条件のご案内（公開前プレビュー確認用ページ）です。
          </p>
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.container}>
          <div className={styles.card} style={{ padding: 28, gap: 20 }}>
            {TERMS_SECTIONS.map((item) => (
              <article key={item.title} style={{ display: "grid", gap: 8 }}>
                <h2 style={{ fontSize: 18, margin: 0 }}>{item.title}</h2>
                <p className={styles.cardBody}>{item.body}</p>
              </article>
            ))}

            <dl className={styles.dlTable}>
              <div className={styles.dlRow}>
                <dt>事業者名</dt>
                <dd>{COMPANY.name}</dd>
              </div>
              <div className={styles.dlRow}>
                <dt>お問い合わせ窓口</dt>
                <dd>{COMPANY.emailDisplay}</dd>
              </div>
            </dl>

            <div className={styles.ctaGroup}>
              <Link href="/legal" className={styles.inlineTextLink}>
                特定商取引法に基づく表記
              </Link>
              <Link href="/privacy" className={styles.inlineTextLink}>
                プライバシーポリシー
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
