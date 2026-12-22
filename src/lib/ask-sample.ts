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
  for (let i = 0; i < clean.length - 1; i += 1) set.add(clean.slice(i, i + 2));
  return set;
}

export function pickSampleAnswer(
  question: string,
  knowledge: AskKnowledge,
): { readonly title: string; readonly text: string }[] {
  const q = grams(question);
  if (q.size === 0) return [];
  // 行単位で質問との近さを見て、近い行だけを（出どころの見出しつきで）最大 4 件（Q: の行は答えの行を添える）返す
  const lines: { title: string; line: string; ratio: number; next?: string }[] = [];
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
      lines.push({ title: c.title, line, next: line.startsWith("Q:") ? rows[i + 1] : undefined, ratio: (hit / q.size) * (1 / (1 + line.length / 150)) });
    }
  }
  const top = lines
    .filter((x) => x.ratio >= 0.12)
    .sort((a, b) => b.ratio - a.ratio)
    .slice(0, 4);
  const byTitle = new Map<string, string[]>();
  // 質問（Q:）の行が選ばれたときは、その答え（A:）の行も一緒に出す
  for (const x of top) byTitle.set(x.title, [...(byTitle.get(x.title) ?? []), x.line, ...(x.next ? [x.next] : [])]);
  return [...byTitle.entries()].map(([title, text]) => ({ title, text: [...new Set(text)].join("\n") }));
}
