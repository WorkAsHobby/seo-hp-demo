import type { Metadata } from "next";
import {
  canonicalUrl,
  getSiteSpec,
  isProductionMode,
  type SeoMeta,
} from "@/lib/site-spec";

export interface PageMetadataOptions {
  readonly ogImage?: string;
  readonly noindex?: boolean;
}

export function buildPageMetadata(
  meta: SeoMeta,
  urlPath: string,
  options: PageMetadataOptions = {},
): Metadata {
  const spec = getSiteSpec();
  const canonical = canonicalUrl(urlPath);
  const productionMode = isProductionMode();
  const indexable = productionMode && !options.noindex;
  const followable = productionMode;
  const ogImagePath =
    options.ogImage?.trim() || spec.seo_aio.og_image || "/assets/og-default.png";
  const ogImageUrl = ogImagePath.startsWith("http")
    ? ogImagePath
    : canonicalUrl(ogImagePath);

  return {
    title: meta.title,
    description: meta.description,
    robots: {
      index: indexable,
      follow: followable,
      googleBot: {
        index: indexable,
        follow: followable,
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
      images: [
        {
          url: ogImageUrl,
          width: 1200,
          height: 630,
          alt: meta.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: meta.title,
      description: meta.description,
      images: [ogImageUrl],
    },
  };
}
