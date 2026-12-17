import type { Metadata } from "next";
import { canonicalUrl, getSiteSpec, type SeoMeta } from "@/lib/site-spec";

export function buildPageMetadata(meta: SeoMeta, urlPath: string): Metadata {
  const spec = getSiteSpec();
  const canonical = canonicalUrl(urlPath);
  return {
    title: meta.title,
    description: meta.description,
    robots: {
      index: false,
      follow: false,
      googleBot: {
        index: false,
        follow: false,
      },
    },
    alternates: {
      canonical,
    },
    openGraph: {
      type: "website",
      locale: "ja_JP",
      siteName: spec.company_profile.legal_name,
      title: meta.title,
      description: meta.description,
      url: canonical,
    },
  };
}
