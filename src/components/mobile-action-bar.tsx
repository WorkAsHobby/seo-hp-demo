"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";

interface MobileActionBarProps {
  readonly primary: { readonly label: string; readonly url: string };
  readonly secondary?: { readonly label: string; readonly url: string };
}

/**
 * スマートフォン（md 未満）の下部に固定する「副CTA（資料請求など）／主CTA（無料相談など）」バー。
 * 表示中はその高さを CSS 変数 `--ask-ai-bottom` へ入れ、左下の「AIに聞く」ボタンがバーに重ならないようにする。
 */
export function MobileActionBar({ primary, secondary }: MobileActionBarProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = document.documentElement;
    const apply = () => {
      const el = ref.current;
      const visible = el ? getComputedStyle(el).display !== "none" : false;
      root.style.setProperty("--ask-ai-bottom", visible && el ? `${el.offsetHeight}px` : "0px");
    };
    apply();
    window.addEventListener("resize", apply);
    return () => {
      window.removeEventListener("resize", apply);
      root.style.removeProperty("--ask-ai-bottom");
    };
  }, []);

  return (
    <div
      ref={ref}
      className="fixed inset-x-0 bottom-0 z-50 flex gap-2.5 border-t border-[var(--color-border-subtle)] bg-white/95 px-3 py-2.5 backdrop-blur md:hidden"
      data-testid="mobile-action-bar"
    >
      {secondary ? (
        <Link href={secondary.url} className="btn-cta-secondary flex-1 text-center text-sm">
          {secondary.label}
        </Link>
      ) : null}
      <Link href={primary.url} className="btn-cta-primary flex-1 text-center text-sm">
        {primary.label}
      </Link>
    </div>
  );
}
