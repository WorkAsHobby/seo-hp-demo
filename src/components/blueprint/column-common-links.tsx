import Link from "next/link";
import styles from "./blueprint.module.css";

export function ColumnCommonLinks() {
  return (
    <aside
      className={styles.commonLinksBox}
      aria-label="主要サービス・対応エリア・関連ページ案内"
    >
      <p
        style={{
          fontSize: 12,
          fontWeight: 700,
          letterSpacing: "0.08em",
          color: "var(--muted)",
          margin: "0 0 8px",
        }}
      >
        RELATED PAGES / 社内共通内部リンク
      </p>
      <h2 style={{ fontSize: 19, fontWeight: 700, margin: "0 0 18px" }}>
        WorkAsHobbyの主要サービス・対応領域・導入事例
      </h2>
      <div className={styles.grid3}>
        <div>
          <h3 style={{ fontSize: 14, fontWeight: 700, margin: "0 0 8px" }}>
            主要サービス
          </h3>
          <ul className={styles.commonLinksList}>
            <li>
              <Link href="/services" className={styles.inlineTextLink}>
                サービス一覧・標準料金案内
              </Link>
            </li>
            <li>
              <Link href="/ai" className={styles.inlineTextLink}>
                AI活用支援（業務実装・コンサル）
              </Link>
            </li>
            <li>
              <Link href="/sales-enablement" className={styles.inlineTextLink}>
                営業組織づくり・研修
              </Link>
            </li>
            <li>
              <Link href="/services/staffing" className={styles.inlineTextLink}>
                副業人材マッチング・BPO
              </Link>
            </li>
            <li>
              <Link href="/services/bootcamp" className={styles.inlineTextLink}>
                副業支援プログラム
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 style={{ fontSize: 14, fontWeight: 700, margin: "0 0 8px" }}>
            テーマ別・対応エリア別支援
          </h3>
          <ul className={styles.commonLinksList}>
            <li>
              <Link
                href="/solutions/b2b-sales-ai"
                className={styles.inlineTextLink}
              >
                法人営業チームのAI活用支援
              </Link>
            </li>
            <li>
              <Link
                href="/solutions/tokyo-ai-consulting"
                className={styles.inlineTextLink}
              >
                東京・首都圏の法人向けAI活用支援
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 style={{ fontSize: 14, fontWeight: 700, margin: "0 0 8px" }}>
            導入事例・会社情報・相談
          </h3>
          <ul className={styles.commonLinksList}>
            <li>
              <Link href="/cases" className={styles.inlineTextLink}>
                導入事例・支援モデル一覧
              </Link>
            </li>
            <li>
              <Link href="/why-wah" className={styles.inlineTextLink}>
                WorkAsHobbyが選ばれる理由
              </Link>
            </li>
            <li>
              <Link href="/about" className={styles.inlineTextLink}>
                会社概要・代表プロフィール
              </Link>
            </li>
            <li>
              <Link href="/contact" className={styles.inlineTextLink}>
                無料相談・お問い合わせフォーム
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </aside>
  );
}
