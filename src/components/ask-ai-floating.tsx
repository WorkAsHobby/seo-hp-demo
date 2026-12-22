"use client";

import Link from "next/link";
import { ExternalLink, MessageSquareText, X } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";

export interface AskAiLink {
  readonly id: string;
  readonly label: string;
  /** 外部のAIを質問文つきで開くURL。Gemini のように質問文を渡せないものは href が空で、copy を使う */
  readonly href: string;
  readonly copyPrompt?: string;
}

interface AskAiFloatingProps {
  readonly buttonLabel: string;
  readonly microLabel?: string;
  readonly heading: string;
  readonly lead: string;
  readonly links: readonly AskAiLink[];
  readonly note: string;
  readonly noteLink?: { readonly label: string; readonly url: string };
}

/**
 * 「AIに聞く」ボタン（基本・追加費用なし）。
 * 画面の左下に常に置かれる1つのボタン。押すとメニュー（小見出し・見出し・AIごとのリンク・注意書き）が開く。
 * 入力欄はなく、決まった質問文（事業の紹介つき）で、訪問者自身のAIを新しいタブで開く。
 * メニューの外をクリックするか Esc キーで閉じる。サイト側からAIへ情報は送らず、計測タグも含まない。
 */
export function AskAiFloating(props: AskAiFloatingProps) {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState("");
  const rootRef = useRef<HTMLDivElement>(null);
  const menuId = useId();

  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    // タッチ端末（iOS Safari など）でも外側のタップで閉じるよう、mousedown ではなく pointerdown を使う
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  async function copy(link: AskAiLink) {
    if (!link.copyPrompt) return;
    try {
      await navigator.clipboard.writeText(link.copyPrompt);
      setCopied(link.id);
      window.setTimeout(() => setCopied(""), 2500);
    } catch {
      setCopied("");
    }
  }

  // 注意書きの中の note_link の語だけをリンクにする
  const noteParts =
    props.noteLink && props.note.includes(props.noteLink.label)
      ? props.note.split(props.noteLink.label)
      : null;

  return (
    <div
      ref={rootRef}
      className="ask-ai-floating fixed left-3 z-[60] sm:left-5"
      style={{ bottom: "calc(var(--ask-ai-bottom, 0px) + 12px)" }}
      data-testid="ask-ai-floating"
    >
      {open ? (
        <div
          id={menuId}
          role="dialog"
          aria-label={props.heading}
          className="absolute bottom-[calc(100%+10px)] left-0 w-[calc(100vw-24px)] max-w-[460px] rounded-xl border border-[var(--color-border-subtle)] bg-white px-4 pb-4 shadow-[0_8px_28px_rgba(0,0,0,0.18)] sm:px-5"
          data-testid="ask-ai-menu"
        >
          <div className="flex items-start justify-between gap-3 border-b border-[var(--color-border-subtle)] pb-3 pt-4">
            <div>
              {props.microLabel ? (
                <p className="text-[13px] font-bold leading-snug text-[var(--color-contrast-cta)]">
                  {props.microLabel}
                </p>
              ) : null}
              <p className="mt-1 text-base font-bold leading-relaxed text-[var(--color-primary)] sm:text-lg">
                {props.heading}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-[var(--color-text-muted)] sm:text-[13px]">
                {props.lead}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="閉じる"
              className="mt-2 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-[var(--color-text-muted)] hover:bg-[var(--color-surface-tint)]"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <ul className="mt-3 grid grid-cols-3 gap-1.5 sm:gap-2">
            {props.links.map((link) => (
              <li key={link.id}>
                <a
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={link.copyPrompt ? () => void copy(link) : undefined}
                  className="relative flex h-full min-h-[48px] items-center justify-center rounded-lg bg-[var(--color-primary)] px-1 py-3 text-center text-[13px] font-bold leading-tight text-white shadow-[0_3px_0_rgba(0,0,0,0.25)] transition hover:translate-y-0.5 hover:bg-[var(--color-contrast-cta)] hover:shadow-[0_1px_0_rgba(0,0,0,0.25)] sm:text-[15px]"
                >
                  <span>{copied === link.id ? "コピーしました" : link.label}</span>
                  <ExternalLink className="absolute right-1.5 top-1.5 h-3 w-3 opacity-75" aria-hidden="true" />
                  <span className="sr-only">（新しいタブで開きます）</span>
                </a>
              </li>
            ))}
          </ul>
          {props.links.some((l) => l.copyPrompt) ? (
            <p className="mt-2 text-[11px] leading-relaxed text-[var(--color-text-muted)]">
              Gemini は質問文を引き渡せないため、押すと質問文をコピーして開きます。貼り付けてご利用ください。
            </p>
          ) : null}

          <p className="mt-3 text-xs leading-relaxed text-[var(--color-text-muted)]">
            {noteParts && props.noteLink ? (
              <>
                {noteParts[0]}
                <Link href={props.noteLink.url} className="underline">
                  {props.noteLink.label}
                </Link>
                {noteParts.slice(1).join(props.noteLink.label)}
              </>
            ) : (
              props.note
            )}
          </p>
        </div>
      ) : null}

      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls={open ? menuId : undefined}
        className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full bg-[var(--color-primary)] px-4 text-[13px] font-bold text-white shadow-[0_4px_14px_rgba(0,0,0,0.18)] ring-1 ring-white/50 hover:opacity-90 sm:px-[18px] sm:text-sm"
        data-testid="ask-ai-button"
      >
        <MessageSquareText className="h-4 w-4 shrink-0" aria-hidden="true" />
        <span>{props.buttonLabel}</span>
      </button>
    </div>
  );
}
