// 「AIに質問する（埋め込み型・追加スキル）」の答えの元を、site-spec.yaml の公開済みの記載だけから作る。
// ask_ai.chat.enabled が true のときだけ public/ask-knowledge.json を出力し、false のときは削除する。
import fs from "node:fs";
import path from "node:path";
import YAML from "yaml";

const root = process.cwd();
const spec = YAML.parse(fs.readFileSync(path.join(root, "content", "site-spec.yaml"), "utf8"));
const out = path.join(root, "public", "ask-knowledge.json");

if (spec.ask_ai?.enabled !== true || spec.ask_ai?.chat?.enabled !== true) {
  fs.rmSync(out, { force: true });
  process.exit(0);
}

const cp = spec.company_profile ?? {};
const chunks = [];
const add = (title, lines) => {
  const text = lines.filter(Boolean).join("\n").trim();
  if (text) chunks.push({ title, text });
};

add("会社の概要", [
  cp.footer_aio_summary?.body,
  ...(cp.about_section?.paragraphs ?? []),
  cp.headquarters?.address_display ? `所在地：${cp.headquarters.address_display}` : "",
  cp.established ? `設立：${cp.established}` : "",
]);
for (const s of spec.services ?? []) {
  add(`サービス：${s.name}`, [
    s.short_summary,
    s.lead,
    s.audience ? `対象：${s.audience}` : "",
    s.pricing_guide?.display_text ? `料金の目安：${s.pricing_guide.display_text}` : "",
    s.pricing_guide?.contract_term_note ? `契約期間：${s.pricing_guide.contract_term_note}` : "",
    s.fit_companies?.length ? `向いている会社：${s.fit_companies.join("／")}` : "",
    s.non_fit_companies?.length ? `向いていない会社：${s.non_fit_companies.join("／")}` : "",
    s.process_steps?.length ? `進め方：${s.process_steps.map((p) => `${p.title}（${p.description}）`).join("→")}` : "",
    s.deliverables?.length ? `成果物：${s.deliverables.join("／")}` : "",
  ]);
}
const sp = spec.standard_pricing;
if (sp) {
  add("標準料金", [
    sp.plan_name,
    sp.scope ? `範囲：${sp.scope}` : "",
    sp.duration ? `期間：${sp.duration}` : "",
    sp.monthly_fee ? `月額：${sp.monthly_fee}${sp.monthly_tax_note ? `（${String(sp.monthly_tax_note).replace(/^[（(]|[）)]$/g, "")}）` : ""}` : "",
    sp.initial_fee ? `初期費用：${sp.initial_fee}` : "",
    sp.payment_note,
    sp.summary_line,
    sp.additional_note,
  ]);
}
if (spec.flow?.steps?.length) {
  add("ご相談から導入までの流れ", spec.flow.steps.map((st) => `${st.step_number} ${st.title}：${st.description}`));
}
for (const f of spec.faqs ?? []) add(`よくある質問：${f.question}`, [`Q: ${f.question}`, `A: ${f.answer}`]);
for (const lp of [...(spec.industry_lps ?? []), ...(spec.area_lps ?? [])]) {
  for (const f of lp.faqs ?? []) add(`よくある質問：${f.question}`, [`Q: ${f.question}`, `A: ${f.answer}`]);
}

const contactUrl = spec.header?.primary_cta?.url ?? "/contact/";
fs.mkdirSync(path.dirname(out), { recursive: true });
fs.writeFileSync(
  out,
  JSON.stringify({ name: cp.legal_name ?? cp.brand_name ?? "", site_url: cp.site_url ?? "", contact_url: contactUrl, chunks }, null, 1),
);
console.log(`ask-knowledge: ${chunks.length} chunks -> public/ask-knowledge.json`);
