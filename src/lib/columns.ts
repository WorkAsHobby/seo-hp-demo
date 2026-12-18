import fs from "node:fs";
import path from "node:path";
import YAML from "yaml";
import { getSiteSpec, type SeoMeta } from "@/lib/site-spec";

export interface ColumnFaqItem {
  readonly question: string;
  readonly answer: string;
}

export interface ColumnCtaOverride {
  readonly badge?: string;
  readonly heading?: string;
  readonly body?: string;
  readonly primary_label?: string;
  readonly primary_url?: string;
}

export interface ColumnArticleFrontmatter {
  readonly slug: string;
  readonly title: string;
  readonly status: "published" | "draft";
  readonly category: string;
  readonly published_at: string;
  readonly updated_at: string;
  readonly reading_time_minutes: number;
  readonly lead: string;
  readonly related_service_slugs: readonly string[];
  readonly seo_meta: SeoMeta;
  readonly author?: string;
  readonly target_keyword?: string;
  readonly search_intent?:
    | "informational"
    | "commercial"
    | "comparison"
    | "transactional"
    | "navigational";
  readonly related_case_slugs?: readonly string[];
  readonly related_model_slugs?: readonly string[];
  readonly summary_points?: readonly string[];
  readonly faqs?: readonly ColumnFaqItem[];
  readonly og_image?: string;
  readonly noindex?: boolean;
  readonly cta_override?: ColumnCtaOverride;
}

export interface ColumnHeading {
  readonly level: 2 | 3;
  readonly text: string;
  readonly id: string;
  readonly line: number;
}

export interface ColumnArticle extends ColumnArticleFrontmatter {
  readonly file_name: string;
  readonly body: string;
  readonly headings: readonly ColumnHeading[];
}

export interface GetColumnsOptions {
  readonly includeDrafts?: boolean;
}

function stripInlineMarkdown(raw: string): string {
  return raw
    .replace(/!\[([^\]]*)\]\([^)]+\)/g, "$1")
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/`([^`]+)`/g, "$1")
    .replace(/(\*\*|__)(.*?)\1/g, "$2")
    .replace(/(\*|_)(.*?)\1/g, "$2")
    .replace(/~~(.*?)~~/g, "$1")
    .replace(/\s+#+\s*$/, "")
    .trim();
}

export function extractHeadings(markdown: string): readonly ColumnHeading[] {
  const lines = markdown.split(/\r?\n/);
  const headings: ColumnHeading[] = [];
  let inFence = false;
  let h2Index = 0;
  let h3Index = 0;

  for (let i = 0; i < lines.length; i += 1) {
    const line = lines[i];
    if (/^\s*(?:```|~~~)/.test(line)) {
      inFence = !inFence;
      continue;
    }
    if (inFence) continue;

    const match = line.match(/^(#{2,3})\s+(.+?)\s*$/);
    if (!match) continue;

    const level = match[1].length as 2 | 3;
    const text = stripInlineMarkdown(match[2]);
    if (!text) continue;

    if (level === 2) {
      h2Index += 1;
      h3Index = 0;
      headings.push({
        level: 2,
        text,
        id: `sec-${h2Index}`,
        line: i + 1,
      });
    } else {
      h3Index += 1;
      headings.push({
        level: 3,
        text,
        id: `sec-${Math.max(1, h2Index)}-${h3Index}`,
        line: i + 1,
      });
    }
  }

  return headings;
}

function parseFrontmatterAndBody(
  rawContent: string,
  fileName: string,
): { frontmatter: ColumnArticleFrontmatter; body: string } | null {
  const normalized = rawContent.replace(/^\uFEFF/, "");
  const match = normalized.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  if (!match) {
    throw new Error(`Column markdown "${fileName}" is missing valid YAML frontmatter delimited by ---.`);
  }
  const parsed = YAML.parse(match[1]) as Partial<ColumnArticleFrontmatter> | null;
  if (!parsed || typeof parsed !== "object") {
    throw new Error(`Column markdown "${fileName}" frontmatter did not parse to an object.`);
  }
  const slug = String(parsed.slug ?? "").trim();
  const status = parsed.status === "published" ? "published" : "draft";
  const body = match[2].trim();

  const frontmatter: ColumnArticleFrontmatter = {
    slug,
    title: String(parsed.title ?? ""),
    status,
    category: String(parsed.category ?? ""),
    published_at: String(parsed.published_at ?? ""),
    updated_at: String(parsed.updated_at ?? parsed.published_at ?? ""),
    reading_time_minutes:
      typeof parsed.reading_time_minutes === "number" && parsed.reading_time_minutes >= 1
        ? parsed.reading_time_minutes
        : 5,
    lead: String(parsed.lead ?? ""),
    related_service_slugs: Array.isArray(parsed.related_service_slugs)
      ? parsed.related_service_slugs.map((s) => String(s))
      : [],
    seo_meta: {
      title: String(parsed.seo_meta?.title ?? parsed.title ?? ""),
      description: String(parsed.seo_meta?.description ?? parsed.lead ?? ""),
      h1: String(parsed.seo_meta?.h1 ?? parsed.title ?? ""),
    },
    ...(parsed.author ? { author: String(parsed.author) } : {}),
    ...(parsed.target_keyword ? { target_keyword: String(parsed.target_keyword) } : {}),
    ...(parsed.search_intent ? { search_intent: parsed.search_intent } : {}),
    ...(Array.isArray(parsed.related_case_slugs)
      ? { related_case_slugs: parsed.related_case_slugs.map((s) => String(s)) }
      : {}),
    ...(Array.isArray(parsed.related_model_slugs)
      ? { related_model_slugs: parsed.related_model_slugs.map((s) => String(s)) }
      : {}),
    ...(Array.isArray(parsed.summary_points)
      ? { summary_points: parsed.summary_points.map((s) => String(s)) }
      : {}),
    ...(Array.isArray(parsed.faqs)
      ? {
          faqs: parsed.faqs.map((item) => ({
            question: String(item.question ?? ""),
            answer: String(item.answer ?? ""),
          })),
        }
      : {}),
    ...(parsed.og_image ? { og_image: String(parsed.og_image) } : {}),
    ...(typeof parsed.noindex === "boolean" ? { noindex: parsed.noindex } : {}),
    ...(parsed.cta_override && typeof parsed.cta_override === "object"
      ? { cta_override: parsed.cta_override }
      : {}),
  };

  return { frontmatter, body };
}

function resolveColumnsDir(): string {
  const spec = getSiteSpec();
  const configured = spec.column_config.directory_path?.trim() || "content/columns";
  return path.join(/*turbopackIgnore: true*/ process.cwd(), configured);
}

let cachedAllColumns: readonly ColumnArticle[] | null = null;

function loadAllColumnsFromDisk(): readonly ColumnArticle[] {
  if (cachedAllColumns) {
    return cachedAllColumns;
  }

  const columnsDir = resolveColumnsDir();
  if (!fs.existsSync(columnsDir)) {
    cachedAllColumns = [];
    return cachedAllColumns;
  }

  const entries = fs
    .readdirSync(columnsDir, { withFileTypes: true })
    .filter((entry) => entry.isFile() && entry.name.endsWith(".md"))
    .sort((a, b) => a.name.localeCompare(b.name));

  const articles: ColumnArticle[] = [];
  for (const entry of entries) {
    const fullPath = path.join(columnsDir, entry.name);
    const raw = fs.readFileSync(fullPath, "utf8");
    const parsed = parseFrontmatterAndBody(raw, entry.name);
    if (!parsed) continue;
    articles.push({
      ...parsed.frontmatter,
      file_name: entry.name,
      body: parsed.body,
      headings: extractHeadings(parsed.body),
    });
  }

  articles.sort((a, b) => {
    const dateDiff = b.published_at.localeCompare(a.published_at);
    if (dateDiff !== 0) return dateDiff;
    return a.slug.localeCompare(b.slug);
  });

  cachedAllColumns = articles;
  return cachedAllColumns;
}

export function getAllColumns(
  options: GetColumnsOptions = {},
): readonly ColumnArticle[] {
  const all = loadAllColumnsFromDisk();
  if (options.includeDrafts) {
    return all;
  }
  return all.filter((article) => article.status === "published");
}

export function getPublishedColumns(): readonly ColumnArticle[] {
  return getAllColumns({ includeDrafts: false });
}

export function getColumnBySlug(slug: string): ColumnArticle | undefined {
  return getPublishedColumns().find((article) => article.slug === slug);
}
