import { AskAiFloating, type AskAiLink } from "@/components/ask-ai-floating";
import { ASK_AI_LABELS, askAiProviderUrl, buildSitePrompt } from "@/lib/ask-ai-links";
import { getSiteSpec } from "@/lib/site-spec";

/**
 * 全ページに置く「AIに聞く」ボタン。`site-spec.yaml` の `ask_ai.enabled: true` のときだけ出る。
 * 質問文は設定（会社名・選ばれたい分野・サービス名・聞く項目・根拠ページ）から作る。入力欄はない。
 * 質問文の設計は skills/seo-corporate-site-blueprint/references/ask-ai-button-guide.md を参照。
 */
export function AskAiWidget() {
  const spec = getSiteSpec();
  const cfg = spec.ask_ai;
  if (!cfg || cfg.enabled !== true) return null;

  const prompt = buildSitePrompt(spec);
  const ids = cfg.providers ?? ["chatgpt", "claude", "google"];
  const links: AskAiLink[] = ids.map((id) => ({
    id,
    label: ASK_AI_LABELS[id],
    href: askAiProviderUrl(id, prompt, cfg.chatgpt_param ?? "q"),
    ...(id === "gemini" ? { copyPrompt: prompt } : {}),
  }));

  return (
    <AskAiFloating
      buttonLabel={cfg.button_label}
      microLabel={cfg.micro_label}
      heading={cfg.heading}
      lead={cfg.lead}
      links={links}
      note={cfg.note}
      noteLink={cfg.note_link}
    />
  );
}
