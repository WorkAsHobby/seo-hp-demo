"use client";

import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useState } from "react";

interface ConceptPreviewHeaderProps {
  readonly logoSrc: string;
}

const SECTION_LINKS = [
  { label: "支援内容", href: "#strengths" },
  { label: "事例", href: "#cases" },
  { label: "進め方", href: "#process" },
  { label: "サービス・料金", href: "#plans" },
  { label: "よくある質問", href: "#faq" },
  { label: "会社紹介", href: "#company" },
] as const;

const SUBPAGE_LINKS = [
  { label: "コラム", href: "/column/" },
  { label: "会社概要", href: "/company/" },
] as const;

export function ConceptPreviewHeader({ logoSrc }: ConceptPreviewHeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="cp-header-band">
      <div className="cp-nav cp-wrap">
        <a
          className="cp-logo"
          href="#top"
          aria-label="WorkAsHobby AIの右腕 ページの先頭へ"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={logoSrc}
            alt="WorkAsHobby"
            width={904}
            height={243}
            decoding="async"
          />
          <span className="cp-logo-sep" aria-hidden="true" />
          <span className="cp-logo-service">AIの右腕</span>
        </a>

        <nav className="cp-menu" aria-label="ページ内・サイト案内">
          {SECTION_LINKS.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
          <span className="cp-menu-divider" aria-hidden="true" />
          {SUBPAGE_LINKS.map((item) => (
            <Link key={item.href} href={item.href} className="cp-menu-subpage">
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="cp-nav-actions">
          <Link className="cp-nav-secondary" href="/download/">
            資料請求
          </Link>
          <a className="cp-nav-cta" href="#contact">
            無料相談
          </a>
          <button
            type="button"
            className="cp-menu-toggle"
            aria-label={menuOpen ? "メニューを閉じる" : "メニューを開く"}
            aria-expanded={menuOpen}
            aria-controls="cp-mobile-drawer"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? (
              <X className="cp-menu-toggle-icon" aria-hidden="true" />
            ) : (
              <Menu className="cp-menu-toggle-icon" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {menuOpen ? (
        <div id="cp-mobile-drawer" className="cp-mobile-drawer">
          <nav
            className="cp-mobile-nav cp-wrap"
            aria-label="モバイル用ナビゲーション"
          >
            <p className="cp-mobile-nav-group-label">ページ内のご案内</p>
            <div className="cp-mobile-nav-links">
              {SECTION_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                >
                  {item.label}
                </a>
              ))}
            </div>
            <p className="cp-mobile-nav-group-label">関連ページ</p>
            <div className="cp-mobile-nav-links">
              {SUBPAGE_LINKS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                >
                  {item.label}
                </Link>
              ))}
              <Link href="/service/" onClick={() => setMenuOpen(false)}>
                サービス一覧・詳細
              </Link>
              <Link href="/download/" onClick={() => setMenuOpen(false)}>
                サービス紹介資料
              </Link>
            </div>
            <div className="cp-mobile-drawer-ctas">
              <a
                className="cp-cta-button cp-mobile-full-btn"
                href="#contact"
                onClick={() => setMenuOpen(false)}
              >
                無料相談を申し込む
              </a>
              <Link
                className="cp-btn-outline-dark cp-mobile-full-btn"
                href="/download/"
                onClick={() => setMenuOpen(false)}
              >
                サービス紹介資料を見る
              </Link>
            </div>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
