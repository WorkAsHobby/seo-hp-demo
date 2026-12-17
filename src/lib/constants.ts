// Site-wide constants (static preview build)

export const BASE_PATH = "/seo-hp-demo" as const;
export const SITE_NAME = "WorkAsHobby" as const;
export const SITE_URL = "https://workashobby.github.io/seo-hp-demo" as const;
export const SITE_DESCRIPTION =
  "営業組織構築 × AI実装 × 副業人材。コンサルではない、実装パートナー。" as const;

export const COMPANY = {
  name: "株式会社WorkAsHobby",
  ceo: "代表取締役 小泉 頌二郎",
  address: "〒141-0031 東京都品川区西五反田八丁目1番13号 5階",
  tel: "03-6821-1948",
  email: "contact@example.com",
  emailDisplay: "contact@example.com（プレビュー用サンプル表記）",
  url: `${SITE_URL}/`,
} as const;

export function assetPath(path: string): string {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${BASE_PATH}${normalized}`;
}

export function siteUrl(path: string): string {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  if (normalized === "/") {
    return `${SITE_URL}/`;
  }
  const hasExtension = /\.[a-z0-9]+$/i.test(normalized);
  if (hasExtension) {
    return `${SITE_URL}${normalized}`;
  }
  const withSlash = normalized.endsWith("/") ? normalized : `${normalized}/`;
  return `${SITE_URL}${withSlash}`;
}
