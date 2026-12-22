import { AskAiPanel, type AskAiProvider } from "@/components/ask-ai-panel";
import { AskAiChat } from "@/components/ask-ai-chat";
import { BASE_PATH, getSiteSpec } from "@/lib/site-spec";

const PROVIDER_LABELS: Record<AskAiProvider["id"], string> = {
  chatgpt: "ChatGPT",
  claude: "Claude",
  perplexity: "Perplexity",
  gemini: "Gemini",
};

/** `site-spec.yaml` の `ask_ai.enabled: true` のときだけ表示する「AIに聞く」セクション。 */
export function AskAiSection() {
  const spec = getSiteSpec();
  const cfg = spec.ask_ai;
  if (!cfg || cfg.enabled !== true) return null;

  const providers = (cfg.providers ?? ["chatgpt", "claude", "perplexity", "gemini"]).map((id) => ({
    id,
    label: PROVIDER_LABELS[id],
  }));
  const siteUrl = spec.seo_aio.canonical_base_url;
  const name = spec.company_profile.legal_name;
  const summary = spec.company_profile.footer_aio_summary?.body ?? "";
  const promptTemplate =
    `${name}（${siteUrl}）についての質問です。次の「事業の説明」と公式サイトに載っている情報だけをもとに、日本語で答えてください。` +
    `載っていないことは推測せず「載っていません」と答え、問い合わせ先を案内してください。\n` +
    (summary ? `【事業の説明】${summary}\n` : "") +
    `質問：{question}`;

  return (
    <section className="section-pad bg-[var(--color-surface-tint)]" aria-label="AIに聞く">
      <div className="container-main max-w-3xl space-y-6">
        {cfg.chat?.enabled === true ? (
          <AskAiChat
            heading={cfg.chat.heading}
            lead={cfg.chat.lead}
            placeholder={cfg.chat.placeholder}
            unanswerableText={cfg.chat.unanswerable_text}
            contactLabel={cfg.chat.contact_label}
            contactUrl={spec.header.primary_cta.url}
            basePath={BASE_PATH}
          />
        ) : null}
        <AskAiPanel
          heading={cfg.heading}
          lead={cfg.lead}
          questionLabel={cfg.question_label}
          defaultQuestion={cfg.default_question}
          promptTemplate={promptTemplate}
          providers={providers}
          note={cfg.note}
        />
      </div>
    </section>
  );
}
