import { buildAskAiPrompt, measurePrompt } from "../../scripts/lib/ask-ai-prompt.mjs";
import { canonicalUrl, type AskAiProviderId, type SiteSpec } from "@/lib/site-spec";

export const ASK_AI_LABELS: Record<AskAiProviderId, string> = {
  chatgpt: "ChatGPT",
  claude: "Claude",
  perplexity: "Perplexity",
  google: "Google AIモード",
  gemini: "Gemini",
};

export function askAiProviderUrl(
  id: AskAiProviderId,
  prompt: string,
  chatgptParam: "q" | "prompt" = "q",
): string {
  const q = encodeURIComponent(prompt);
  switch (id) {
    case "chatgpt":
      return `https://chatgpt.com/?${chatgptParam}=${q}`;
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

/** このサイトのURLで、設定どおりの質問文を作る */
export function buildSitePrompt(spec: SiteSpec): string {
  return buildAskAiPrompt(spec, { urlFor: (p: string) => canonicalUrl(p) }) as string;
}

export { buildAskAiPrompt, measurePrompt };
