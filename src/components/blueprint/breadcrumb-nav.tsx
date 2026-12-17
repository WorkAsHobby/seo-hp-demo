import Link from "next/link";
import type { BreadcrumbEntry } from "@/lib/blueprint/json-ld";
import styles from "./blueprint.module.css";

export function BreadcrumbNav({
  entries,
}: {
  readonly entries: readonly BreadcrumbEntry[];
}) {
  return (
    <nav className={styles.breadcrumbBar} aria-label="パンくずリスト">
      <div className={styles.container}>
        <ol className={styles.breadcrumbList}>
          {entries.map((entry, index) => {
            const isLast = index === entries.length - 1;
            return (
              <li key={entry.path} style={{ display: "flex", gap: 8 }}>
                {index > 0 && <span aria-hidden="true">/</span>}
                {isLast ? (
                  <span aria-current="page">{entry.name}</span>
                ) : (
                  <Link href={entry.path}>{entry.name}</Link>
                )}
              </li>
            );
          })}
        </ol>
      </div>
    </nav>
  );
}
