import type { Metadata } from "next";
import { SiteShell } from "@/components/site-shell";
import { ASK_AI_LABELS, askAiProviderUrl, buildAskAiPrompt, buildSitePrompt, measurePrompt } from "@/lib/ask-ai-links";
import { getSiteSpec, type AskAiKind } from "@/lib/site-spec";

// 試験用ページ：「AIに聞く」の質問文を、実際のAIで試すための一覧。検索には出さない
export const metadata: Metadata = {
  title: "「AIに聞く」質問文の試験",
  robots: { index: false, follow: false },
};

interface Row {
  readonly label: string;
  readonly note?: string;
  readonly prompt: string;
}

export default function AskAiLabPage() {
  const spec = getSiteSpec();
  const cfg = spec.ask_ai;
  const rows: Row[] = [];
  if (cfg) {
    rows.push({ label: "標準（このサイトのページを根拠にする質問文）", prompt: buildSitePrompt(spec) });
    for (const v of cfg.test_variants ?? []) {
      const prompt = buildAskAiPrompt(spec, {
        cfg: {
          ...cfg,
          company_name: v.company_name ?? cfg.company_name,
          target_field: v.target_field ?? cfg.target_field,
          service_name: v.service_name ?? cfg.service_name,
          reference_pages: v.reference_pages,
        },
        asks: v.asks as readonly AskAiKind[] | undefined,
        // 試験用は絶対URLをそのまま使う。トップURLは top_url（省略時は最初の参照ページ）
        urlFor: (p: string) => (p === "/" ? (v.top_url ?? v.reference_pages[0]?.url ?? "") : p),
      }) as string;
      rows.push({ label: `試験用：${v.label}`, note: v.note, prompt });
    }
  }

  return (
    <SiteShell minimalChrome>
      <section className="section-pad">
        <div className="container-main max-w-4xl space-y-8">
          <div>
            <h1 className="text-2xl font-bold text-[var(--color-primary)]">「AIに聞く」質問文の試験</h1>
            <p className="mt-2 text-sm leading-relaxed text-[var(--color-text-muted)]">
              質問文ごとに、実際のAIで開いて確かめるための一覧です（検索には出ません）。
            </p>
          </div>
          {rows.length === 0 ? <p className="text-sm">「AIに聞く」の設定（ask_ai）がありません。</p> : null}
          {rows.map((row) => {
            const m = measurePrompt(row.prompt) as { chars: number; encoded: number };
            return (
              <article key={row.label} className="rounded-2xl border border-[var(--color-border-subtle)] bg-white p-5">
                <h2 className="text-lg font-bold text-[var(--color-primary)]">{row.label}</h2>
                {row.note ? <p className="mt-1 text-xs text-[var(--color-text-muted)]">{row.note}</p> : null}
                <p className="mt-3 text-xs text-[var(--color-text-muted)]">
                  質問文 {m.chars} 字（リンクに入れると約 {m.encoded} 字）
                </p>
                <pre
                  className="mt-2 whitespace-pre-wrap break-words rounded-lg bg-[var(--color-surface-tint)] p-3 text-xs leading-relaxed"
                  data-testid="lab-prompt"
                >
                  {row.prompt}
                </pre>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {(
                    [
                      ["chatgpt", "q", "ChatGPT（?q=）"],
                      ["chatgpt", "prompt", "ChatGPT（?prompt=）"],
                      ["claude", "q", ASK_AI_LABELS.claude],
                      ["google", "q", ASK_AI_LABELS.google],
                      ["perplexity", "q", ASK_AI_LABELS.perplexity],
                    ] as const
                  ).map(([id, param, name]) => (
                    <li key={`${id}-${param}`}>
                      <a
                        href={askAiProviderUrl(id, row.prompt, param)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-cta-secondary inline-flex min-h-[40px] items-center px-3 text-xs"
                      >
                        {name}で開く
                      </a>
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </section>
    </SiteShell>
  );
}
