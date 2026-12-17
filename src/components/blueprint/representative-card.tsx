import Link from "next/link";
import { REPRESENTATIVE_PROFILE } from "@/lib/blueprint/site-data";
import styles from "./blueprint.module.css";

export function RepresentativeCard({
  compact = false,
  showAboutLink = true,
}: {
  readonly compact?: boolean;
  readonly showAboutLink?: boolean;
}) {
  return (
    <div className={styles.repCard} data-placeholder-boundary="representative-photo">
      <div
        className={styles.repPhotoFrame}
        role="img"
        aria-label={`代表取締役 ${REPRESENTATIVE_PROFILE.name} 顔写真枠（${REPRESENTATIVE_PROFILE.photoStatus}）`}
      >
        <div className={styles.repSilhouette} aria-hidden="true">
          SK
        </div>
        <span className={styles.placeholderBadge}>
          {REPRESENTATIVE_PROFILE.photoStatus}
        </span>
        <span className={styles.repPhotoCaption}>
          代表者実写真枠
          <br />
          （小泉 頌二郎）
        </span>
      </div>

      <div style={{ display: "grid", gap: 10 }}>
        <div>
          <p className={styles.repRole}>
            {REPRESENTATIVE_PROFILE.title} / {REPRESENTATIVE_PROFILE.englishName}
          </p>
          <p className={styles.repName}>{REPRESENTATIVE_PROFILE.name}</p>
        </div>
        <p className={styles.cardBody} style={{ color: "var(--ink)" }}>
          {REPRESENTATIVE_PROFILE.shortMessage}
        </p>
        {!compact && (
          <p style={{ fontSize: 12, color: "var(--muted)", margin: 0 }}>
            ※ {REPRESENTATIVE_PROFILE.photoSpecNote}
          </p>
        )}
        {showAboutLink && (
          <div>
            <Link href="/about#representative" className={styles.inlineTextLink}>
              代表者の経歴・会社概要を見る
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
