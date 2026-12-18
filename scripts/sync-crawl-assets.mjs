import fs from "node:fs";
import path from "node:path";
import YAML from "yaml";

const starterRoot = process.cwd();
const specPath = path.join(starterRoot, "content", "site-spec.yaml");
const publicDir = path.join(starterRoot, "public");
const robotsPath = path.join(publicDir, "robots.txt");
const sitemapPath = path.join(publicDir, "sitemap.xml");
const llmsPath = path.join(publicDir, "llms.txt");

const mode =
  (process.env.SITE_MODE ?? "demo").trim().toLowerCase() === "production"
    ? "production"
    : "demo";

const rawBasePath = (process.env.NEXT_PUBLIC_BASE_PATH ?? "").trim().replace(/\/$/, "");
const basePath = rawBasePath
  ? rawBasePath.startsWith("/")
    ? rawBasePath
    : `/${rawBasePath}`
  : "";

const spec = YAML.parse(fs.readFileSync(specPath, "utf8"));
const canonicalOrigin = String(spec.seo_aio?.canonical_base_url ?? "https://example.jp").replace(/\/$/, "");

function toFullUrl(routePath) {
  const normalized = routePath === "/" ? "/" : `${routePath.replace(/\/$/, "")}/`;
  return `${canonicalOrigin}${basePath}${normalized}`;
}

function escapeXml(str) {
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;");
}

function validateProductionEndpoint(name) {
  const raw = String(process.env[name] ?? "").trim();
  if (!raw) {
    return `${name} is not set`;
  }
  const lower = raw.toLowerCase();
  if (
    lower.includes("example.com") ||
    lower.includes("example.jp") ||
    lower.includes("localhost") ||
    lower.includes("127.0.0.1")
  ) {
    return `${name} contains forbidden placeholder/local host ("${raw}")`;
  }
  if (raw.startsWith("/")) {
    if (raw.startsWith("//") || raw.length < 2 || /\s/.test(raw)) {
      return `${name} is not a valid relative API path ("${raw}")`;
    }
    return null;
  }
  try {
    const parsed = new URL(raw);
    if (parsed.protocol !== "https:" && parsed.protocol !== "http:") {
      return `${name} must use https://, http://, or a same-origin /api/... path (got ${parsed.protocol})`;
    }
    const host = parsed.hostname.toLowerCase();
    if (
      host === "localhost" ||
      host === "127.0.0.1" ||
      host === "example.com" ||
      host.endsWith(".example.com") ||
      host === "example.jp" ||
      host.endsWith(".example.jp")
    ) {
      return `${name} points to forbidden placeholder/local host "${host}"`;
    }
    return null;
  } catch {
    return `${name} is not a valid URL or relative path ("${raw}")`;
  }
}

function loadPublishedIndexableColumns() {
  const configuredDir = String(spec.column_config?.directory_path ?? "content/columns").trim();
  const columnsDir = path.resolve(starterRoot, configuredDir || "content/columns");
  if (!fs.existsSync(columnsDir)) {
    return [];
  }

  const entries = fs
    .readdirSync(columnsDir, { withFileTypes: true })
    .filter((entry) => entry.isFile() && entry.name.endsWith(".md"))
    .sort((a, b) => a.name.localeCompare(b.name));

  const published = [];
  for (const entry of entries) {
    const raw = fs.readFileSync(path.join(columnsDir, entry.name), "utf8").replace(/^\uFEFF/, "");
    const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---/);
    if (!match) continue;
    const fm = YAML.parse(match[1]);
    if (!fm || typeof fm !== "object") continue;
    if (fm.status !== "published") continue;
    if (fm.noindex === true) continue;
    const slug = String(fm.slug ?? "").trim();
    if (!slug) continue;
    published.push({
      slug,
      title: String(fm.title ?? slug),
      lead: String(fm.lead ?? ""),
      published_at: String(fm.published_at ?? ""),
    });
  }

  published.sort((a, b) => {
    const diff = b.published_at.localeCompare(a.published_at);
    return diff !== 0 ? diff : a.slug.localeCompare(b.slug);
  });
  return published;
}

fs.mkdirSync(publicDir, { recursive: true });

if (mode === "production") {
  const requiredEnvVars = [
    "NEXT_PUBLIC_CONTACT_ENDPOINT",
    "NEXT_PUBLIC_SALES_ENDPOINT",
    ...(spec.forms?.document_download?.enabled !== false ? ["NEXT_PUBLIC_DOWNLOAD_ENDPOINT"] : []),
  ];
  const endpointErrors = requiredEnvVars
    .map((key) => validateProductionEndpoint(key))
    .filter(Boolean);

  if (endpointErrors.length > 0) {
    console.error("[sync-crawl-assets] FAIL-FAST: SITE_MODE=production requires valid form endpoints:");
    for (const err of endpointErrors) {
      console.error(`  - ${err}`);
    }
    process.exit(1);
  }

  const sitemapUrl = `${canonicalOrigin}${basePath}/sitemap.xml`;
  const robotsTxt = `User-agent: *\nAllow: /\n\nSitemap: ${sitemapUrl}\n`;
  fs.writeFileSync(robotsPath, robotsTxt, "utf8");

  const cases = spec.cases ?? [];
  const serviceModels = spec.service_models ?? [];
  const caseDetailSlugs =
    cases.length > 0
      ? cases.map((c) => `/case/${c.slug}/`)
      : serviceModels.map((m) => `/case/${m.slug}/`);
  const publishedColumns = loadPublishedIndexableColumns();

  const routes = [
    "/",
    "/service/",
    ...(spec.services ?? []).map((s) => s.url_path),
    "/reason/",
    "/case/",
    ...caseDetailSlugs,
    ...(spec.industry_lps ?? []).map((lp) => lp.url_path),
    ...(spec.area_lps ?? []).map((lp) => lp.url_path),
    ...(publishedColumns.length > 0
      ? [
          "/column/",
          ...publishedColumns.map((a) => `/column/${a.slug}/`),
        ]
      : []),
    "/company/",
    ...(spec.forms?.document_download?.enabled ? ["/download/"] : []),
    "/contact/",
    "/contact/sales/",
    "/privacy/",
    "/legal/",
    "/legal/terms/",
  ];

  const uniqueRoutes = [...new Set(routes)];
  const xmlLines = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...uniqueRoutes.map(
      (route) => `  <url>\n    <loc>${escapeXml(toFullUrl(route))}</loc>\n  </url>`,
    ),
    "</urlset>",
    "",
  ];
  fs.writeFileSync(sitemapPath, xmlLines.join("\n"), "utf8");

  const cp = spec.company_profile ?? {};
  const llmsLines = [
    `# ${cp.legal_name ?? cp.brand_name ?? "Corporate Site"}`,
    "",
    `> ${spec.seo_aio?.top_seo_meta?.description ?? ""}`,
    "",
    "## 会社概要",
    `- 社名: ${cp.legal_name ?? ""}（${cp.brand_name ?? ""}）`,
    `- 代表者: ${cp.representative?.title ?? ""} ${cp.representative?.name ?? ""}`,
    `- 設立: ${cp.established ?? ""}`,
    `- 所在地: 〒${cp.headquarters?.postal_code ?? ""} ${cp.headquarters?.address_display ?? ""}`,
    `- 公式URL: ${toFullUrl("/")}`,
    "",
    "## 事業概要",
    cp.footer_aio_summary?.body ?? "",
    "",
    "## 提供サービス",
    ...(spec.services ?? []).map(
      (s) =>
        `- [${s.name}](${toFullUrl(s.url_path)}): ${s.short_summary}（${s.pricing_guide?.display_text ?? ""}）`,
    ),
    "",
    "## 主要ページ",
    `- [トップページ](${toFullUrl("/")})`,
    `- [サービス一覧・料金目安](${toFullUrl("/service/")})`,
    `- [選ばれる理由・市場比較](${toFullUrl("/reason/")})`,
    `- [${cases.length > 0 ? "導入事例一覧" : "支援モデル・対応業務例"}](${toFullUrl("/case/")})`,
    ...(publishedColumns.length > 0 ? [`- [実務コラム一覧](${toFullUrl("/column/")})`] : []),
    `- [会社概要](${toFullUrl("/company/")})`,
    `- [無料相談・お問い合わせ](${toFullUrl("/contact/")})`,
    ...(publishedColumns.length > 0
      ? [
          "",
          "## 実務コラム",
          ...publishedColumns.map(
            (a) => `- [${a.title}](${toFullUrl(`/column/${a.slug}/`)}): ${a.lead}`,
          ),
        ]
      : []),
    "",
  ];
  fs.writeFileSync(llmsPath, llmsLines.join("\n"), "utf8");

  console.log(
    `[sync-crawl-assets] SITE_MODE=production -> robots.txt (Allow), sitemap.xml (${uniqueRoutes.length} URLs, publishedColumns=${publishedColumns.length}), and llms.txt generated.`,
  );
} else {
  const robotsTxt = "User-agent: *\nDisallow: /\n";
  fs.writeFileSync(robotsPath, robotsTxt, "utf8");
  if (fs.existsSync(sitemapPath)) {
    fs.unlinkSync(sitemapPath);
  }
  if (fs.existsSync(llmsPath)) {
    fs.unlinkSync(llmsPath);
  }
  console.log("[sync-crawl-assets] SITE_MODE=demo -> robots.txt (Disallow) & sitemap.xml/llms.txt omitted.");
}
