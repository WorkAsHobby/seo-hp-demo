import Link from "next/link";
import { RepresentativeCard } from "./representative-card";
import styles from "./blueprint.module.css";

export function CtaBanner({
  variant = "final",
  heading = "まずは、いま困っている業務の整理からご相談ください。",
  body = "初回相談は無料です。AIで取り組むべき優先業務の選定、標準料金・期間の目安、社内体制の進め方を率直に整理します。",
  buttonLabel = "無料相談を申し込む",
  serviceParam,
  secondaryHref = "/services",
  secondaryLabel = "サービス・標準料金を見る",
}: {
  readonly variant?: "mid" | "final";
  readonly heading?: string;
  readonly body?: string;
  readonly buttonLabel?: string;
  readonly serviceParam?: string;
  readonly secondaryHref?: string;
  readonly secondaryLabel?: string;
}) {
  const contactHref = serviceParam
    ? `/contact?service=${encodeURIComponent(serviceParam)}`
    : "/contact";

  if (variant === "mid") {
    return (
      <section className={styles.midCtaBand} aria-label="無料相談のご案内">
        <div className={styles.container}>
          <div className={styles.ctaBannerGrid}>
            <div style={{ display: "grid", gap: 14 }}>
              <span className={styles.badge}>初回相談無料・オンライン／対面対応</span>
              <h2 className={styles.sectionTitle}>{heading}</h2>
              <p className={styles.cardBody} style={{ color: "var(--ink)" }}>
                {body}
              </p>
              <div className={styles.ctaGroup} style={{ marginTop: 4 }}>
                <Link href={contactHref} className={styles.ctaButton}>
                  {buttonLabel}
                </Link>
                <Link href={secondaryHref} className={styles.secondaryButton}>
                  {secondaryLabel}
                </Link>
              </div>
              <p style={{ fontSize: 13.5, margin: 0 }}>
                ボタンからではなく概要だけ送りたい方は、
                <Link href={contactHref} className={styles.inlineTextLink}>
                  無料相談フォームからお問い合わせください
                </Link>
                。
              </p>
            </div>

            <RepresentativeCard compact showAboutLink={false} />
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className={styles.finalCtaBand} aria-label="お問い合わせ導線">
      <div className={styles.container}>
        <div className={styles.ctaBannerGrid}>
          <div style={{ display: "grid", gap: 14 }}>
            <p
              className={styles.sectionKicker}
              style={{ color: "#b5d2e0", margin: 0 }}
            >
              FREE CONSULTATION
            </p>
            <h2 className={styles.sectionTitle} style={{ color: "#ffffff" }}>
              {heading}
            </h2>
            <p
              style={{
                fontSize: 15,
                lineHeight: 1.85,
                color: "#d9eaf2",
                margin: 0,
              }}
            >
              {body}
            </p>
            <p style={{ fontSize: 13.5, color: "#c9dfeb", margin: 0 }}>
              相談前のご不明点は、
              <Link href={contactHref} className={styles.inlineTextLinkDark}>
                お問い合わせフォーム（1分で入力完了）
              </Link>
              よりお気軽にお送りいただけます。
            </p>
          </div>

          <div style={{ display: "grid", gap: 12 }}>
            <Link
              href={contactHref}
              className={styles.ctaButton}
              style={{ width: "100%" }}
            >
              {buttonLabel}
            </Link>
            <Link
              href={secondaryHref}
              className={styles.secondaryButtonDark}
              style={{ width: "100%" }}
            >
              {secondaryLabel}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
