"use client";

import { Check, Copy, ExternalLink } from "lucide-react";
import { useState } from "react";

export interface AskAiProvider {
  readonly id: "chatgpt" | "claude" | "perplexity" | "gemini";
  readonly label: string;
}

interface AskAiPanelProps {
  readonly heading: string;
  readonly lead: string;
  readonly questionLabel: string;
  readonly defaultQuestion: string;
  readonly promptTemplate: string;
  readonly providers: readonly AskAiProvider[];
  readonly note: string;
}

/**
 * 「AIに聞く」ボタン（基本・追加費用なし）。訪問者が質問を入力すると、
 * 事業の説明つきの質問文を作り、訪問者自身のAI（ChatGPT／Claude／Perplexity／Gemini）を開く。
 * このサイトからAIへ送信される情報はなく、利用料も発生しない。回答はそれぞれのAIの画面に表示される。
 */
function buildUrl(id: AskAiProvider["id"], prompt: string): string {
  const q = encodeURIComponent(prompt);
  switch (id) {
    case "chatgpt":
      return `https://chatgpt.com/?q=${q}`;
    case "claude":
      return `https://claude.ai/new?q=${q}`;
    case "perplexity":
      return `https://www.perplexity.ai/search?q=${q}`;
    case "gemini":
      // Gemini は質問文の引き渡しに公式対応がない。コピーした質問文を貼り付けて使う
      return "https://gemini.google.com/app";
  }
}

export function AskAiPanel(props: AskAiPanelProps) {
  const [question, setQuestion] = useState(props.defaultQuestion);
  const [copied, setCopied] = useState(false);
  const [copyFailed, setCopyFailed] = useState(false);
  const asked = question.trim() || props.defaultQuestion;
  // 関数で置換する（質問に $& などが入っても特殊記号として解釈されない）
  const prompt = props.promptTemplate.replace("{question}", () => asked);

  async function copyPrompt() {
    try {
      await navigator.clipboard.writeText(prompt);
      setCopied(true);
      setCopyFailed(false);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
      setCopyFailed(true);
    }
  }

  return (
    <div
      className="rounded-2xl border border-[var(--color-border-subtle)] bg-white p-6 shadow-[0_8px_32px_rgba(19,41,75,0.06)] sm:p-8"
      data-testid="ask-ai-panel"
    >
      <h2 className="text-xl font-bold tracking-tight text-[var(--color-primary)] md:text-2xl">
        {props.heading}
      </h2>
      <p className="mt-2 text-sm leading-[1.9] text-[var(--color-text-muted)]">{props.lead}</p>

      <label
        htmlFor="ask-ai-question"
        className="mt-5 block text-xs font-bold text-[var(--color-primary)]"
      >
        {props.questionLabel}
      </label>
      <textarea
        id="ask-ai-question"
        rows={2}
        maxLength={300}
        value={question}
        onChange={(e) => setQuestion(e.target.value)}
        className="mt-1 w-full rounded-lg border border-[var(--color-border-subtle)] px-3.5 py-2.5 text-sm text-[var(--color-text-primary)]"
      />

      <div className="mt-4 flex flex-wrap gap-2.5">
        {props.providers.map((p) => (
          <a
            key={p.id}
            href={buildUrl(p.id, prompt)}
            target="_blank"
            rel="noopener noreferrer"
            onClick={p.id === "gemini" ? () => void copyPrompt() : undefined}
            className="btn-cta-secondary inline-flex min-h-[44px] items-center gap-1.5 px-4 text-sm"
          >
            <span>{p.label}で聞く<span className="sr-only">（新しいタブで開きます）</span></span>
            <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          </a>
        ))}
        <button
          type="button"
          onClick={() => void copyPrompt()}
          className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-[var(--color-border-subtle)] px-4 text-sm font-bold text-[var(--color-primary)]"
        >
          {copied ? (
            <Check className="h-4 w-4 shrink-0" aria-hidden="true" />
          ) : (
            <Copy className="h-4 w-4 shrink-0" aria-hidden="true" />
          )}
          <span>{copied ? "質問文をコピーしました" : "質問文をコピー"}</span>
        </button>
      </div>
      <p className="mt-3 text-xs font-bold text-[var(--color-contrast-cta)]" role="status" aria-live="polite">
        {copyFailed ? "コピーできませんでした。質問文を選んで、手動でコピーしてください。" : ""}
      </p>
      <p className="mt-2 text-xs leading-relaxed text-[var(--color-text-muted)]">{props.note}</p>
    </div>
  );
}
