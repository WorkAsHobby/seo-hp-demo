// 「AIに聞く」の質問文が聞いている項目が、根拠ページに実際に載っているかを確かめる検査。
//
//   npm run build && npm run check:ask-ai             # 書き出し済みサイト（out/）の根拠ページを読む
//   npm run check:ask-ai -- --variants                # 試験用の質問文（ask_ai.test_variants）の根拠ページを実URLで確かめる（要ネットワーク）
//
// 確かめること：①聞く項目ごとに、根拠ページ（reference_pages）の本文にその項目の材料（料金なら「円」など）がある
//   ②サービス名・会社名が根拠ページに載っている（質問文の名前と、AIが読むページの名前が一致する）③質問文の長さが目安以内
//   ④サイトに根拠が無い項目（例：事例が無いのに実績）は質問に入っていない
// 載っていない項目があれば exit 1。項目を外すか、根拠ページに材料を足してから公開する。
import fs from "node:fs";
import path from "node:path";
import YAML from "yaml";
import { ASK_CATALOG, buildAskAiPrompt, measurePrompt, PROMPT_LIMITS, resolveAsks } from "./lib/ask-ai-prompt.mjs";

const root = process.cwd();
const args = process.argv.slice(2);
const wantVariants = args.includes("--variants");
const outDir = path.resolve(root, args.includes("--out") ? args[args.indexOf("--out") + 1] : "out");
const spec = YAML.parse(fs.readFileSync(path.join(root, "content", "site-spec.yaml"), "utf8"));
const cfg = spec.ask_ai;

const errors = [];
const warns = [];
const log = (s) => console.log(s);

function textOf(html) {
  // ヘッダー・フッター（全ページ共通の文）は根拠に数えない。<main> があればその中だけを読む
  const main = html.match(/<main[\s\S]*?<\/main>/);
  if (!main) {
    // 書き出し済みサイト（自分のサイト）では <main> が必須。実URL（--variants）の相手ページは警告にとどめる
    (wantVariants ? warns : errors).push("<main> の無いページがある（ヘッダー・フッターの共通文も根拠に数えてしまうため、根拠として確かめられない）");
  }
  return (main ? main[0] : html)
    .replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>|<svg[\s\S]*?<\/svg>/g, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/\s+/g, " ");
}

function rawBasePath() {
  const b = (process.env.NEXT_PUBLIC_BASE_PATH ?? "").trim().replace(/\/$/, "");
  return b ? (b.startsWith("/") ? b : `/${b}`) : "";
}

function canonicalUrl(p) {
  const base = String(spec.seo_aio?.canonical_base_url ?? spec.company_profile.site_url).replace(/\/$/, "");
  const norm = p.startsWith("/") ? p : `/${p}`;
  if (norm === "/") return `${base}${rawBasePath()}/`;
  if (/\.[a-z0-9]+$/i.test(norm)) return `${base}${rawBasePath()}${norm}`;
  return `${base}${rawBasePath()}${norm.replace(/\/$/, "")}/`;
}

function pageFile(url) {
  const p = url.split("#")[0].split("?")[0];
  const pathname = p.startsWith("http") ? new URL(p).pathname : p;
  const bp = rawBasePath();
  const rel = (bp && pathname.startsWith(bp) ? pathname.slice(bp.length) : pathname).replace(/^\/+|\/+$/g, "");
  return path.join(outDir, rel, "index.html");
}

function checkPrompt(label, prompt) {
  const m = measurePrompt(prompt);
  log(`  質問文 ${m.chars} 字（URLに入れると約 ${m.encoded} 字）`);
  if (m.chars > PROMPT_LIMITS.errorChars) errors.push(`${label}: 質問文が ${m.chars} 字で長すぎる（上限 ${PROMPT_LIMITS.errorChars} 字）`);
  else if (m.chars > PROMPT_LIMITS.warnChars) warns.push(`${label}: 質問文が ${m.chars} 字（目安 ${PROMPT_LIMITS.warnChars} 字以内）`);
}

function checkEvidence(label, asks, pages, companyNames, serviceName) {
  // pages: [{label, url, text}]
  for (const key of asks) {
    const def = ASK_CATALOG[key];
    // reference_pages の covers に項目を書いたページがあれば、そのページだけを根拠として確かめる（無ければ全ページから探す）
    const declared = pages.filter((pg) => (pg.covers ?? []).includes(key));
    const candidates = declared.length > 0 ? declared : pages;
    const hits = candidates.filter((pg) => def.pattern.test(pg.text));
    if (hits.length > 0) log(`  ✔ ${key}（${def.ask}）：${hits.map((h) => `「${h.label}」`).join("")}に材料あり`);
    else errors.push(`${label}: 「${def.ask}」の材料が根拠ページのどこにも載っていない（探した材料：${def.keywords.join("・")}）。質問から外すか、根拠ページに載せる`);
  }
  const core = String(serviceName).split(/[「（(]/)[0].trim();
  if (core && !pages.some((pg) => pg.text.includes(core))) errors.push(`${label}: サービス名「${core}」が根拠ページに載っていない（質問文の名前とAIが読むページの名前を一致させる）`);
  const quoted = String(serviceName).match(/「([^」]+)」/);
  if (quoted && !pages.some((pg) => pg.text.includes(quoted[1]))) errors.push(`${label}: 案内名「${quoted[1]}」が根拠ページに載っていない`);
  if (!pages.some((pg) => companyNames.some((n) => pg.text.includes(n)))) errors.push(`${label}: 会社名（${companyNames.join(" / ")}）が根拠ページに載っていない`);
}

if (!cfg || cfg.enabled !== true) {
  log("ask_ai は無効のため検査をスキップします。");
  process.exit(0);
}

const companyNames = [cfg.company_name, spec.company_profile.legal_name, spec.company_profile.brand_name].filter(Boolean);
const companyName = (cfg.company_name ?? "").trim() || spec.company_profile.legal_name;

if (!wantVariants) {
  log("【標準の質問文】");
  const { included, excluded } = resolveAsks(spec, cfg);
  for (const e of excluded) log(`  － ${e.key}：外した（${e.reason}）`);
  const prompt = buildAskAiPrompt(spec, { urlFor: canonicalUrl });
  checkPrompt("標準", prompt);
  const pages = [];
  for (const r of cfg.reference_pages ?? []) {
    const file = pageFile(r.url);
    if (!fs.existsSync(file)) {
      errors.push(`標準: 根拠ページ「${r.label}」（${r.url}）が ${path.relative(root, file)} に無い。先に npm run build を実行する`);
      continue;
    }
    pages.push({ label: r.label, url: r.url, covers: r.covers, text: textOf(fs.readFileSync(file, "utf8")) });
  }
  checkEvidence("標準", included, pages, [companyName], cfg.service_name);
  log(`\n質問文：${prompt}`);
} else {
  for (const v of cfg.test_variants ?? []) {
    log(`【試験用：${v.label}】`);
    const asks = v.asks ?? resolveAsks(spec, cfg).included;
    for (const key of asks) {
      if (ASK_CATALOG[key] && !ASK_CATALOG[key].rule(spec)) {
        warns.push(`${v.label}: 「${ASK_CATALOG[key].ask}」はこのサイトに根拠が無いが、別サイトのページを根拠にする試験用のため、相手ページの記載で判断する（記載が無ければ失敗）`);
      }
    }
    const vcfg = {
      ...cfg,
      company_name: v.company_name ?? cfg.company_name,
      target_field: v.target_field ?? cfg.target_field,
      service_name: v.service_name ?? cfg.service_name,
      reference_pages: v.reference_pages,
    };
    const prompt = buildAskAiPrompt(spec, {
      cfg: vcfg,
      asks,
      urlFor: (p) => (p === "/" ? (v.top_url ?? v.reference_pages[0].url) : p),
    });
    checkPrompt(v.label, prompt);
    const pages = [];
    for (const r of v.reference_pages) {
      try {
        const res = await fetch(r.url, { redirect: "follow", headers: { "User-Agent": "Mozilla/5.0 (ask-ai-check)" } });
        if (!res.ok) {
          errors.push(`${v.label}: 根拠ページ「${r.label}」（${r.url}）が HTTP ${res.status}`);
          continue;
        }
        pages.push({ label: r.label, url: r.url, covers: r.covers, text: textOf(await res.text()) });
      } catch (e) {
        errors.push(`${v.label}: 根拠ページ「${r.label}」（${r.url}）を取得できない（${e.message}）`);
      }
    }
    checkEvidence(v.label, asks, pages, [(v.company_name ?? cfg.company_name ?? spec.company_profile.legal_name).replace(/^株式会社/, "")], vcfg.service_name);
    log(`\n質問文：${prompt}\n`);
  }
}

for (const w of warns) console.warn(`WARN ${w}`);
if (errors.length > 0) {
  console.error(`\n[FAIL] ${errors.length} 件：`);
  for (const e of errors) console.error(`  - ${e}`);
  process.exit(1);
}
log("\n[PASS] 質問文が聞いている項目は、根拠ページに載っています。");
