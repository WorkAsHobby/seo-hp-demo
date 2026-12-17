import type { FaqItem } from "@/lib/blueprint/site-data";
import styles from "./blueprint.module.css";

export function FaqAccordion({
  faqs,
}: {
  readonly faqs: readonly FaqItem[];
}) {
  return (
    <div className={styles.faqList}>
      {faqs.map((item) => (
        <details key={item.question} className={styles.faqItem}>
          <summary>
            <span>Q. {item.question}</span>
            <span aria-hidden="true" style={{ fontSize: 18, flexShrink: 0 }}>
              +
            </span>
          </summary>
          <p className={styles.faqAnswer}>{item.answer}</p>
        </details>
      ))}
    </div>
  );
}
