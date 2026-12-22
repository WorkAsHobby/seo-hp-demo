"use client";

import Link from "next/link";
import { Loader2, MessageCircleQuestion } from "lucide-react";
import { useState, type FormEvent } from "react";
import { TurnstileWidget } from "@/components/turnstile-widget";
import { pickSampleAnswer, type AskKnowledge } from "@/lib/ask-sample";
import { readTurnstileToken, resetTurnstile } from "@/lib/form-submit";

interface AskAiChatProps {
  readonly heading: string;
  readonly lead: string;
  readonly placeholder: string;
  readonly unanswerableText: string;
  readonly contactLabel: string;
  readonly contactUrl: string;
  readonly basePath: string;
}

const ENDPOINT = (process.env.NEXT_PUBLIC_ASK_ENDPOINT ?? "").trim();

interface Answer {
  readonly kind: "ai" | "sample" | "fallback" | "error";
  readonly text: string;
  readonly parts?: readonly { readonly title: string; readonly text: string }[];
}

/**
 * 「AIに質問する」埋め込み型（追加スキル）。答えの元は、サイトに載せた事業の説明だけ。
 * NEXT_PUBLIC_ASK_ENDPOINT が設定されていれば Workers AI の Worker（/api/ask）へ送る。
 * 未設定（静的な見本ページ）のときは、掲載文から該当部分を抜き出す「見本表示」で動く。
 */
export function AskAiChat(props: AskAiChatProps) {
  const [question, setQuestion] = useState("");
  const [busy, setBusy] = useState(false);
  const [answer, setAnswer] = useState<Answer | null>(null);
  const sampleMode = ENDPOINT === "";

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const q = question.trim();
    if (!q) return;
    setBusy(true);
    setAnswer(null);
    try {
      if (sampleMode) {
        const res = await fetch(`${props.basePath}/ask-knowledge.json`);
        const knowledge = (await res.json()) as AskKnowledge;
        const parts = pickSampleAnswer(q, knowledge);
        setAnswer(
          parts.length > 0
            ? { kind: "sample", text: "", parts }
            : { kind: "fallback", text: props.unanswerableText },
        );
      } else {
        const res = await fetch(ENDPOINT, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ question: q, turnstile_token: readTurnstileToken() }),
        });
        const body = (await res.json()) as { ok?: boolean; answer?: string; answerable?: boolean; error?: string };
        resetTurnstile();
        if (!res.ok || !body.ok) {
          setAnswer({ kind: "error", text: body.error ?? "うまくお答えできませんでした。お手数ですが、お問い合わせください。" });
        } else if (body.answerable === false) {
          setAnswer({ kind: "fallback", text: props.unanswerableText });
        } else {
          setAnswer({ kind: "ai", text: body.answer ?? "" });
        }
      }
    } catch {
      resetTurnstile();
      setAnswer({ kind: "error", text: "通信に失敗しました。時間をおいて再度お試しください。" });
    } finally {
      setBusy(false);
    }
  }

  return (
    <div
      className="rounded-2xl border border-[var(--color-border-subtle)] bg-white p-6 shadow-[0_8px_32px_rgba(19,41,75,0.06)] sm:p-8"
      data-testid="ask-ai-chat"
    >
      <h2 className="flex items-center gap-2 text-xl font-bold tracking-tight text-[var(--color-primary)] md:text-2xl">
        <MessageCircleQuestion className="h-6 w-6 shrink-0 text-[var(--color-contrast-cta)]" aria-hidden="true" />
        {props.heading}
      </h2>
      <p className="mt-2 text-sm leading-[1.9] text-[var(--color-text-muted)]">{props.lead}</p>

      <form onSubmit={onSubmit} className="mt-5 space-y-3">
        <label htmlFor="ask-chat-question" className="sr-only">
          質問
        </label>
        <textarea
          id="ask-chat-question"
          rows={2}
          maxLength={300}
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          placeholder={props.placeholder}
          className="w-full rounded-lg border border-[var(--color-border-subtle)] px-3.5 py-2.5 text-sm text-[var(--color-text-primary)]"
        />
        <TurnstileWidget />
        <button
          type="submit"
          disabled={busy || question.trim() === ""}
          className="btn-cta-primary inline-flex min-h-[44px] items-center gap-2 px-5 text-sm disabled:opacity-60"
        >
          {busy ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> : null}
          <span>{busy ? "確認しています" : "質問する"}</span>
        </button>
      </form>

      <div role="status" aria-live="polite">
      {answer ? (
        <div
          className="mt-5 rounded-xl bg-[var(--color-surface-tint)] p-4 text-sm leading-[1.9] text-[var(--color-text-primary)]"
          data-testid="ask-ai-answer"
        >
          {answer.kind === "sample" ? (
            <>
              <p className="mb-2 text-xs font-bold text-[var(--color-text-muted)]">
                見本表示：実際のAIの回答ではなく、サイトに載せた説明から該当部分を抜き出して表示しています。
              </p>
              {answer.parts?.map((p) => (
                <div key={p.title} className="mt-2">
                  <p className="font-bold text-[var(--color-primary)]">{p.title}</p>
                  <p className="whitespace-pre-wrap">{p.text}</p>
                </div>
              ))}
            </>
          ) : (
            <p className="whitespace-pre-wrap">{answer.text}</p>
          )}
          {answer.kind === "fallback" || answer.kind === "error" ? (
            <Link href={props.contactUrl} className="btn-cta-primary mt-4 inline-flex min-h-[44px] items-center px-5 text-sm">
              {props.contactLabel}
            </Link>
          ) : null}
        </div>
      ) : null}
      </div>
    </div>
  );
}
