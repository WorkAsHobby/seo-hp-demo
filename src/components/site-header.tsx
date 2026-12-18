"use client";

import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useState } from "react";

interface NavItem {
  readonly label: string;
  readonly url: string;
}

interface SiteHeaderProps {
  readonly brandName: string;
  readonly logoSrc: string;
  readonly tagline: string;
  readonly navItems: readonly NavItem[];
  readonly primaryCta: { readonly label: string; readonly url: string };
  readonly secondaryCta?: { readonly label: string; readonly url: string };
  readonly minimal?: boolean;
}

export function SiteHeader({
  brandName,
  logoSrc,
  tagline,
  navItems,
  primaryCta,
  secondaryCta,
  minimal = false,
}: SiteHeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--color-border-subtle)] bg-white/95 backdrop-blur-md">
      <div className="container-main flex min-h-[72px] items-center justify-between gap-4 py-2.5">
        <Link
          href="/"
          className="group flex flex-col items-start gap-0.5 focus-visible:outline-2"
          aria-label={`${brandName} トップページへ`}
        >
          <span className="hidden text-[11px] font-medium leading-none tracking-wide text-[var(--color-text-muted)] sm:block">
            {tagline}
          </span>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={logoSrc}
            alt={brandName}
            width={176}
            height={32}
            className="h-7 w-auto object-contain sm:h-8"
          />
        </Link>

        {minimal ? (
          <Link
            href="/"
            className="inline-flex min-h-[44px] shrink-0 items-center whitespace-nowrap text-sm font-medium text-[var(--color-text-muted)] transition-colors hover:text-[var(--color-text-primary)]"
          >
            トップページへ戻る
          </Link>
        ) : (
          <>
            <nav
              aria-label="主要メニュー"
              className="hidden items-center gap-6 lg:flex"
            >
              {navItems.map((item) => (
                <Link
                  key={item.url}
                  href={item.url}
                  className="shrink-0 whitespace-nowrap text-sm font-medium text-[var(--color-text-primary)] transition-colors hover:text-[var(--color-contrast-cta)]"
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            <div className="hidden items-center gap-2.5 lg:flex">
              {secondaryCta ? (
                <Link
                  href={secondaryCta.url}
                  className="inline-flex min-h-[44px] shrink-0 items-center justify-center whitespace-nowrap rounded-full border border-[var(--color-primary)]/30 px-4 text-sm font-semibold text-[var(--color-primary)] transition-colors hover:border-[var(--color-primary)] hover:bg-[var(--color-primary)]/5"
                >
                  {secondaryCta.label}
                </Link>
              ) : null}
              <Link
                href={primaryCta.url}
                className="inline-flex min-h-[44px] shrink-0 items-center justify-center whitespace-nowrap rounded-full bg-[var(--color-contrast-cta)] px-5 text-sm font-bold text-white transition-colors hover:bg-[var(--color-contrast-cta-hover)]"
              >
                {primaryCta.label}
              </Link>
            </div>

            <div className="flex items-center gap-2 lg:hidden">
              <Link
                href={primaryCta.url}
                className="inline-flex min-h-[44px] shrink-0 items-center justify-center whitespace-nowrap rounded-full bg-[var(--color-contrast-cta)] px-4 text-xs font-bold text-white"
              >
                {primaryCta.label}
              </Link>
              <button
                type="button"
                aria-label={menuOpen ? "メニューを閉じる" : "メニューを開く"}
                aria-expanded={menuOpen}
                aria-controls="mobile-nav-drawer"
                onClick={() => setMenuOpen((prev) => !prev)}
                className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-[var(--color-border-subtle)] text-[var(--color-primary)]"
              >
                {menuOpen ? (
                  <X className="h-5 w-5" aria-hidden="true" />
                ) : (
                  <Menu className="h-5 w-5" aria-hidden="true" />
                )}
              </button>
            </div>
          </>
        )}
      </div>

      {!minimal && menuOpen ? (
        <div
          id="mobile-nav-drawer"
          className="border-t border-[var(--color-border-subtle)] bg-white px-5 pb-6 pt-4 lg:hidden"
        >
          <nav aria-label="モバイルメニュー" className="flex flex-col">
            {navItems.map((item) => (
              <Link
                key={item.url}
                href={item.url}
                onClick={() => setMenuOpen(false)}
                className="flex min-h-[48px] items-center border-b border-[var(--color-border-subtle)] text-base font-medium text-[var(--color-text-primary)]"
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="mt-5 flex flex-col gap-3">
            <Link
              href={primaryCta.url}
              onClick={() => setMenuOpen(false)}
              className="btn-cta-primary w-full"
            >
              {primaryCta.label}
            </Link>
            {secondaryCta ? (
              <Link
                href={secondaryCta.url}
                onClick={() => setMenuOpen(false)}
                className="btn-cta-secondary w-full"
              >
                {secondaryCta.label}
              </Link>
            ) : null}
          </div>
        </div>
      ) : null}
    </header>
  );
}
