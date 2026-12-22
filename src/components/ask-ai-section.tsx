import { AskAiChat } from "@/components/ask-ai-chat";
import { AskAiPanel } from "@/components/ask-ai-panel";
import { BASE_PATH, getSiteSpec } from "@/lib/site-spec";

/**
 * ページの中に置く追加の部品（既定は無効）。
 * - `ask_ai.inline.enabled`：入力欄つきの帯（質問を入れて外部のAIを開く）
 * - `ask_ai.chat.enabled`：ページの中で答えが返る埋め込み型（追加スキル「AIに質問する」）
 * どちらも無効なら何も出さない。基本の「AIに聞く」ボタンは全ページ共通の `AskAiWidget`。
 */
export function AskAiSection() {
  const spec = getSiteSpec();
  const cfg = spec.ask_ai;
  const inline = cfg?.inline?.enabled === true ? cfg.inline : null;
  const chat = cfg?.chat?.enabled === true ? cfg.chat : null;
  if (!cfg || (!inline && !chat)) return null;

  const siteUrl = spec.seo_aio.canonical_base_url;
  const name = cfg.company_name?.trim() || spec.company_profile.legal_name;
  const summary = spec.company_profile.footer_aio_summary?.body ?? "";
  const promptTemplate =
    `${name}（${siteUrl}）についての質問です。次の「事業の説明」と公式サイトに載っている情報だけをもとに、日本語で答えてください。` +
    `載っていないことは推測せず「載っていません」と答え、問い合わせ先を案内してください。\n` +
    (summary ? `【事業の説明】${summary}\n` : "") +
    `質問：{question}`;
  const providers = (cfg.providers ?? ["chatgpt", "claude", "google"])
    .filter((id): id is "chatgpt" | "claude" | "perplexity" | "gemini" => id !== "google")
    .map((id) => ({ id, label: { chatgpt: "ChatGPT", claude: "Claude", perplexity: "Perplexity", gemini: "Gemini" }[id] }));

  return (
    <section className="section-pad bg-[var(--color-surface-tint)]" aria-label="AIに質問する">
      <div className="container-main max-w-3xl space-y-6">
        {chat ? (
          <AskAiChat
            heading={chat.heading}
            lead={chat.lead}
            placeholder={chat.placeholder}
            unanswerableText={chat.unanswerable_text}
            contactLabel={chat.contact_label}
            contactUrl={spec.header.primary_cta.url}
            basePath={BASE_PATH}
          />
        ) : null}
        {inline ? (
          <AskAiPanel
            heading={inline.heading}
            lead={inline.lead}
            questionLabel={inline.question_label}
            defaultQuestion={inline.default_question}
            promptTemplate={promptTemplate}
            providers={providers}
            note={inline.note}
          />
        ) : null}
      </div>
    </section>
  );
}
