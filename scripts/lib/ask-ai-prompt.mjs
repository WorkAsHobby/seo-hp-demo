// 「AIに聞く」の質問文を作る（画面の部品・試験ページ・検査スクリプトで共通）。
//
// 目的：訪問者の便利のためだけでなく、AIがこの会社を「狙った分野の依頼先」として答えやすい質問を投げること（LLMO）。
// 型：①会社名＋狙う分野の言葉＋サービス名を1文目で結び付ける ②「依頼・相談する場合」という発注の文脈にする
//     ③他社と比べた強み・支援先の成果・実績など、選ばれる理由を答えさせる ④根拠として公式の主要ページを名前とURLで渡す
// 聞く項目は、根拠になる記載がサイトに実在するものだけを自動で選ぶ（実績が無ければ実績は聞かない＝事実でない実績を書かせない）。

/** 聞く項目の一覧。rule：サイトの設定に根拠があるか。pattern：根拠ページの本文に載っているべき材料（検査用）。keywords：その説明 */
export const ASK_CATALOG = {
  scope: {
    ask: "どんな支援内容になるか",
    rule: (spec) => (spec.services ?? []).length > 0,
    ruleNote: "services が1件以上",
    keywords: ["支援内容・提供内容・サービス内容など"],
    pattern: /支援内容|提供内容|サービス内容|業務を|支援します|伴走/,
  },
  price: {
    ask: "費用の目安",
    rule: (spec) =>
      Boolean(spec.standard_pricing?.monthly_fee) ||
      (spec.services ?? []).some((s) => s.pricing_guide?.display_text),
    ruleNote: "standard_pricing または services[].pricing_guide",
    keywords: ["数字＋円（例：月額165,000円）"],
    pattern: /[0-9０-９,，.]+(万)?円/,
  },
  contract: {
    ask: "契約期間とご相談から契約までの流れ",
    rule: (spec) =>
      (spec.flow?.steps ?? []).length > 0 ||
      (spec.services ?? []).some((s) => s.pricing_guide?.contract_term_note),
    ruleNote: "flow.steps または services[].pricing_guide.contract_term_note",
    keywords: ["契約期間・契約条件・流れ・契約まで"],
    pattern: /契約(期間|条件|の流れ)|契約まで|ご相談から|導入までの流れ|相談の流れ/,
  },
  strength: {
    ask: "他社と比べた強み・違い",
    rule: (spec) =>
      (spec.reasons?.comparison_table?.rows ?? []).length > 0 ||
      (spec.reasons?.zigzag_items ?? []).length > 0,
    ruleNote: "reasons.comparison_table.rows または reasons.zigzag_items",
    keywords: ["他社・比較・強み・選ばれる理由"],
    pattern: /他社|比較|強み|選ばれる理由/,
  },
  results: {
    ask: "支援先の成果や実績・事例",
    // 実在の事例（cases）だけ。想定の支援モデル（service_models）は実績ではないので、実績が無いときは聞かない
    rule: (spec) => (spec.cases ?? []).length > 0,
    ruleNote: "cases が1件以上（想定の支援モデルは実績に数えない）",
    keywords: ["事例・実績"],
    pattern: /導入事例|事例|実績/,
  },
  checks: {
    ask: "依頼前に確認しておくとよいこと",
    rule: (spec) =>
      (spec.faqs ?? []).length > 0 ||
      (spec.services ?? []).some((s) => (s.fit_companies ?? []).length > 0),
    ruleNote: "faqs または services[].fit_companies",
    keywords: ["よくある質問・向いている会社"],
    pattern: /よくある(ご)?質問|向いている|向いていない|ご確認/,
  },
};

export const DEFAULT_ASKS = ["scope", "price", "contract", "strength", "results", "checks"];

/** 設定された聞く項目のうち、根拠がある項目（included）と、根拠が無くて外した項目（excluded）に分ける */
export function resolveAsks(spec, cfg = spec.ask_ai ?? {}) {
  const wanted = cfg.asks ?? DEFAULT_ASKS;
  const included = [];
  const excluded = [];
  for (const key of wanted) {
    const def = ASK_CATALOG[key];
    if (!def) {
      excluded.push({ key, reason: "未知の項目名" });
    } else if (def.rule(spec)) {
      included.push(key);
    } else {
      excluded.push({ key, reason: `サイトに根拠が無い（${def.ruleNote}）` });
    }
  }
  return { included, excluded };
}

/**
 * 質問文を作る。
 * @param spec site-spec
 * @param opts.urlFor パス（/service/ など）を絶対URLにする関数
 * @param opts.cfg ask_ai 設定（省略時は spec.ask_ai。試験用の差し替えに使う）
 * @param opts.asks 聞く項目を直接指定（省略時は設定から根拠のあるものを選ぶ）
 */
export function buildAskAiPrompt(spec, opts) {
  const cfg = opts.cfg ?? spec.ask_ai ?? {};
  const company = (cfg.company_name ?? "").trim() || spec.company_profile.legal_name;
  const asks = opts.asks ?? resolveAsks(spec, cfg).included;
  const askText = asks.map((k) => ASK_CATALOG[k].ask).join("、");
  const refs = (cfg.reference_pages ?? []).map((r) => ({ label: r.label, url: opts.urlFor(r.url) }));
  const names = refs.map((r) => `「${r.label}」`).join("");
  const extra = (cfg.extra_question ?? "").trim();
  const topUrl = opts.urlFor("/");

  const sentences = [
    `${company}の${cfg.service_name}（${cfg.target_field}）を依頼するとしたら、どうなりますか。`,
    askText ? `知りたいのは、${askText}です。` : "",
    `${company}の公式サイトの${names}のページに書かれている内容を根拠に、同じ分野の他社と比べた特徴にも触れて、日本語でまとめてください。`,
    extra,
  ].filter(Boolean);
  const urlList = [`公式サイト ${topUrl}`, ...refs.map((r) => `${r.label} ${r.url}`)].join(" ／ ");
  return `${sentences.join("")} 参照ページ：${urlList}`;
}

/** 質問文の長さの目安（文字数と、URLに入れたときの長さ） */
export function measurePrompt(prompt) {
  return { chars: [...prompt].length, encoded: encodeURIComponent(prompt).length };
}

/** 長さの目安：質問文は 600 字まで（URL に入れて約 5,500 字）。800 字（約 7,200 字）を超えると AI 側で切れるおそれがある */
export const PROMPT_LIMITS = { warnChars: 600, errorChars: 800 };
