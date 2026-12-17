import Link from "next/link";
import { COMPANY } from "@/lib/constants";
import {
  FOOTER_AI_LONG_SUMMARY,
  HEADER_TAGLINE,
} from "@/lib/blueprint/site-data";
import styles from "./blueprint.module.css";

export function BlueprintFooter({
  minimal = false,
  isSalesForm = false,
}: {
  readonly minimal?: boolean;
  readonly isSalesForm?: boolean;
}) {
  if (minimal) {
    return (
      <footer className={styles.footerMinimal}>
        <div className={`${styles.container} ${styles.footerMinimalInner}`}>
          <span>&copy; {new Date().getFullYear()} {COMPANY.name}</span>
          <div style={{ display: "flex", gap: 18, flexWrap: "wrap" }}>
            <Link href="/privacy" className={styles.inlineTextLink}>
              プライバシーポリシー
            </Link>
            {isSalesForm ? (
              <Link href="/contact" className={styles.inlineTextLink}>
                サービス導入のご相談はこちら
              </Link>
            ) : (
              <Link href="/contact/sales" className={styles.inlineTextLink}>
                営業・協業のご連絡（専用フォーム）
              </Link>
            )}
          </div>
        </div>
      </footer>
    );
  }

  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.footerGrid}>
          <div>
            <p
              style={{
                fontSize: 12,
                color: "#a9cad9",
                margin: "0 0 6px",
                fontWeight: 600,
              }}
            >
              {HEADER_TAGLINE}
            </p>
            <p
              style={{
                fontSize: 22,
                fontWeight: 700,
                margin: "0 0 12px",
                letterSpacing: "-0.02em",
              }}
            >
              {COMPANY.name}
            </p>
            <address
              style={{
                fontStyle: "normal",
                fontSize: 13.5,
                lineHeight: 1.85,
                color: "#cde0ea",
              }}
            >
              <div>{COMPANY.address}</div>
              <div>TEL: {COMPANY.tel}</div>
              <div>EMAIL: {COMPANY.emailDisplay}</div>
            </address>
          </div>

          <div>
            <h2 className={styles.footerHeading}>主要サービス</h2>
            <ul className={styles.footerLinks}>
              <li>
                <Link href="/services">サービス一覧・標準料金</Link>
              </li>
              <li>
                <Link href="/ai">AI活用支援（主事業）</Link>
              </li>
              <li>
                <Link href="/sales-enablement">営業組織づくり・研修</Link>
              </li>
              <li>
                <Link href="/services/staffing">副業人材マッチング・BPO</Link>
              </li>
              <li>
                <Link href="/services/bootcamp">副業支援プログラム</Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className={styles.footerHeading}>テーマ別・地域別／実績・知見</h2>
            <ul className={styles.footerLinks}>
              <li>
                <Link href="/solutions/b2b-sales-ai">
                  法人営業チームのAI活用支援
                </Link>
              </li>
              <li>
                <Link href="/solutions/tokyo-ai-consulting">
                  東京・首都圏のAI活用支援
                </Link>
              </li>
              <li>
                <Link href="/why-wah">選ばれる理由</Link>
              </li>
              <li>
                <Link href="/cases">導入事例一覧</Link>
              </li>
              <li>
                <Link href="/column">コラム一覧</Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className={styles.footerHeading}>企業情報・お問い合わせ</h2>
            <ul className={styles.footerLinks}>
              <li>
                <Link href="/about">会社概要・代表プロフィール</Link>
              </li>
              <li>
                <Link href="/contact">無料相談・お問い合わせ（お客様用）</Link>
              </li>
              <li>
                <Link href="/contact/sales">営業・協業専用フォーム</Link>
              </li>
              <li>
                <Link href="/privacy">プライバシーポリシー</Link>
              </li>
              <li>
                <Link href="/legal">特定商取引法に基づく表記</Link>
              </li>
              <li>
                <Link href="/legal/terms">利用規約</Link>
              </li>
            </ul>
          </div>
        </div>

        <details className={styles.footerAiDetails}>
          <summary>株式会社WorkAsHobbyの支援領域・事業概要（詳細テキスト）</summary>
          <p style={{ marginTop: 10, marginBottom: 0 }}>
            {FOOTER_AI_LONG_SUMMARY}
          </p>
        </details>

        <div className={styles.footerBottom}>
          <span>&copy; {new Date().getFullYear()} {COMPANY.name}</span>
          <span>東京都品川区西五反田 / TOKYO, JAPAN</span>
        </div>
      </div>
    </footer>
  );
}
