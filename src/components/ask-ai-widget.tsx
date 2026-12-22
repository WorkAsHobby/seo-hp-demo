import { AskAiFloating, type AskAiLink } from "@/components/ask-ai-floating";
import { canonicalUrl, getSiteSpec, type AskAiProviderId } from "@/lib/site-spec";

const LABELS: Record<AskAiProviderId, string> = {
  chatgpt: "ChatGPT",
  claude: "Claude",
  perplexity: "Perplexity",
  google: "Google AIモード",
  gemini: "Gemini",
};

function providerUrl(id: AskAiProviderId, prompt: string): string {
  const q = encodeURIComponent(prompt);
  switch (id) {
    case "chatgpt":
      return `https://chatgpt.com/?q=${q}`;
    case "claude":
      return `https://claude.ai/new?q=${q}`;
    case "perplexity":
      return `https://www.perplexity.ai/search?q=${q}`;
    case "google":
      return `https://www.google.com/search?udm=50&q=${q}`;
    case "gemini":
      // Gemini は質問文の引き渡しに公式対応がない。質問文をコピーして貼り付けて使う
      return "https://gemini.google.com/app";
  }
}

/**
 * 全ページに置く「AIに聞く」ボタン。`site-spec.yaml` の `ask_ai.enabled: true` のときだけ出る。
 * 質問文は設定（会社名・サービスの一言・質問・参照ページ）から作る。入力欄はない。
 */
export function AskAiWidget() {
  const spec = getSiteSpec();
  const cfg = spec.ask_ai;
  if (!cfg || cfg.enabled !== true) return null;

  const company = cfg.company_name?.trim() || spec.company_profile.legal_name;
  const site = canonicalUrl("/");
  const refs = cfg.reference_pages.map((r) => `・${r.label} ${canonicalUrl(r.url)}`).join(" ");
  const prompt =
    `${company}（${cfg.service_summary}）について知りたいことがあります。${cfg.question} ` +
    `回答は、次の公式サイトのページに書かれている内容を根拠にして、日本語でお願いします。書かれていないことは推測せず、載っていない旨と問い合わせ先を伝えてください。 ` +
    `参照ページ：・トップ ${site}${refs ? ` ${refs}` : ""}`;

  const ids = cfg.providers ?? ["chatgpt", "claude", "google"];
  const links: AskAiLink[] = ids.map((id) => ({
    id,
    label: LABELS[id],
    href: providerUrl(id, prompt),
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
