import {
  CUSTOMER_VOICE_SLOTS,
  PLACEHOLDER_BADGE,
} from "@/lib/blueprint/site-data";
import styles from "./blueprint.module.css";

export function CustomerVoiceGrid({
  title = "お客様の声（掲載準備枠）",
  lead = "本番公開前に、掲載許諾を確認した実在顧客のコメント（実名または許諾済み匿名表記）を反映する専用枠です。架空の声や未確認の数値は掲載していません。",
}: {
  readonly title?: string;
  readonly lead?: string;
}) {
  return (
    <div style={{ marginTop: 36 }} data-placeholder-boundary="customer-voices">
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 12,
          marginBottom: 16,
        }}
      >
        <h3 style={{ fontSize: 21, fontWeight: 700, margin: 0 }}>{title}</h3>
        <span className={styles.placeholderBadge}>{PLACEHOLDER_BADGE}</span>
      </div>
      <p
        className={styles.cardBody}
        style={{ marginBottom: 20, maxWidth: 780 }}
      >
        {lead}
      </p>
      <div className={styles.grid3}>
        {CUSTOMER_VOICE_SLOTS.map((voice) => (
          <article key={voice.id} className={styles.cardTint}>
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: 8,
                alignItems: "center",
              }}
            >
              <span className={styles.badge}>{voice.tag}</span>
              <span className={styles.placeholderBadge}>{voice.status}</span>
            </div>
            <h4 style={{ fontSize: 16, fontWeight: 700, margin: 0 }}>
              {voice.companyLabel}
            </h4>
            <p className={styles.cardBody}>{voice.previewSummary}</p>
          </article>
        ))}
      </div>
    </div>
  );
}
