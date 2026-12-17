"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import {
  BLUEPRINT_NAV_ITEMS,
  HEADER_TAGLINE,
} from "@/lib/blueprint/site-data";
import styles from "./blueprint.module.css";

export function BlueprintHeader({
  minimal = false,
  minimalNote = "初回相談無料・営業勧誘なし",
}: {
  readonly minimal?: boolean;
  readonly minimalNote?: string;
}) {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  const normalizedPath = pathname.replace(/\/$/, "") || "/";

  return (
    <header className={styles.header}>
      <div className={styles.headerInner}>
        <Link
          href="/"
          className={styles.brandLink}
          aria-label="株式会社WorkAsHobby トップページへ"
          onClick={() => setIsOpen(false)}
        >
          <span className={styles.brandTagline}>{HEADER_TAGLINE}</span>
          <span className={styles.brandMain}>
            <span className={styles.brandMark}>WorkAsHobby</span>
            <span className={styles.brandSub}>株式会社WorkAsHobby</span>
          </span>
        </Link>

        {minimal ? (
          <div className={styles.minimalTrust}>
            <span className={styles.minimalBadge}>{minimalNote}</span>
            <span>送信前の確認画面あり</span>
          </div>
        ) : (
          <>
            <nav className={styles.desktopNav} aria-label="メインナビゲーション">
              <ul className={styles.navList}>
                {BLUEPRINT_NAV_ITEMS.map((item) => {
                  const isActive =
                    normalizedPath === item.href ||
                    (item.href !== "/" &&
                      normalizedPath.startsWith(`${item.href}/`));
                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        className={`${styles.navLink} ${isActive ? styles.navLinkActive : ""}`}
                        aria-current={isActive ? "page" : undefined}
                      >
                        {item.label}
                      </Link>
                    </li>
                  );
                })}
              </ul>
              <Link href="/contact" className={styles.headerCta}>
                無料相談
              </Link>
            </nav>

            <button
              type="button"
              className={styles.mobileMenuBtn}
              aria-expanded={isOpen}
              aria-controls="blueprint-mobile-nav"
              onClick={() => setIsOpen((prev) => !prev)}
            >
              {isOpen ? "閉じる" : "メニュー"}
            </button>
          </>
        )}
      </div>

      {!minimal && isOpen && (
        <div id="blueprint-mobile-nav" className={styles.mobileDrawer}>
          <nav aria-label="モバイルナビゲーション">
            <ul className={styles.mobileNavList}>
              {BLUEPRINT_NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={styles.mobileNavLink}
                    onClick={() => setIsOpen(false)}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className={styles.mobileCtaWrap}>
              <Link
                href="/contact"
                className={styles.ctaButton}
                style={{ width: "100%" }}
                onClick={() => setIsOpen(false)}
              >
                無料相談を申し込む
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
