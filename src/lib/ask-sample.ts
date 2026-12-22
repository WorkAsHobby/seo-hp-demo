/**
 * 見本表示（AI を使わない）：サイトに載せた説明（ask-knowledge.json）から、質問に近い部分を抜き出す。
 * GitHub Pages のような静的な置き場で、新しい契約なしに「埋め込み型の動き」を確かめるための表示。
 * 実際の AI 回答（Cloudflare Workers AI）は追加スキルの Worker で動く。
 */
export interface AskKnowledge {
  readonly name: string;
  readonly site_url: string;
  readonly contact_url: string;
  readonly chunks: readonly { readonly title: string; readonly text: string }[];
}

function grams(text: string): Set<string> {
  const clean = text.toLowerCase().replace(/[\s、。，．,.!！?？「」『』（）()・:：;；\-ー/]/g, "");
  const set = new Set<string>();
  for (let i = 0; i < clean.length - 1; i += 1) {
    const g = clean.slice(i, i + 2);
    // ひらがなだけの 2 文字（「です」「ください」の一部など）は意味が薄く、無関係な質問と偶然重なるので数えない
    if (/^[ぁ-ん]{2}$/.test(g)) continue;
    set.add(g);
  }
  return set;
}

export function pickSampleAnswer(
  question: string,
  knowledge: AskKnowledge,
): { readonly title: string; readonly text: string }[] {
  const q = grams(question);
  if (q.size === 0) return [];
  // 行単位で質問との近さを見て、近い行だけを（出どころの見出しつきで）最大 4 件（Q: の行は答えの行を添える）返す
  const lines: { title: string; line: string; ratio: number; raw: number; idx: number; next?: string }[] = [];
  for (const c of knowledge.chunks) {
    const rows = c.text.split("\n");
    for (const [i, line] of rows.entries()) {
      if (line.trim().length < 4) continue;
      const g = grams(`${c.title}${line}`);
      let hit = 0;
      q.forEach((x) => {
        if (g.has(x)) hit += 1;
      });
      // 近さ（質問の2文字の組のうち含まれる割合）を、長い行ほど割り引く（短く的を射た行を優先する）
      lines.push({ title: c.title, line, idx: i, raw: hit / q.size, next: line.startsWith("Q:") ? rows[i + 1] : undefined, ratio: (hit / q.size) * (1 / (1 + line.length / 150)) });
    }
  }
  const top = lines
    .filter((x) => x.raw >= 0.3)
    .sort((a, b) => b.ratio - a.ratio)
    .slice(0, 4);
  // 元の並びの順に、Q: の行は答え（A:）の行を添えて、同じ見出しにまとめる
  const byTitle = new Map<string, { idx: number; line: string }[]>();
  for (const x of top) {
    const rows = byTitle.get(x.title) ?? [];
    rows.push({ idx: x.idx, line: x.line });
    if (x.next) rows.push({ idx: x.idx + 1, line: x.next });
    byTitle.set(x.title, rows);
  }
  return [...byTitle.entries()].map(([title, rows]) => {
    const uniq = new Map(rows.map((r) => [r.idx, r.line]));
    return { title, text: [...uniq.entries()].sort((a, b) => a[0] - b[0]).map(([, l]) => l).join("\n") };
  });
}
