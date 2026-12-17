import { COMPANY, SITE_NAME, siteUrl } from "@/lib/constants";
import type { FaqItem } from "./site-data";

export type BreadcrumbEntry = {
  readonly name: string;
  readonly path: string;
};

export type JsonLdObject = Readonly<Record<string, unknown>>;

export function organizationJsonLd(): JsonLdObject {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: COMPANY.name,
    alternateName: SITE_NAME,
    url: siteUrl("/"),
    logo: siteUrl("/images/logo.png"),
    telephone: COMPANY.tel,
    founder: {
      "@type": "Person",
      name: "小泉 頌二郎",
      jobTitle: "代表取締役",
    },
    address: {
      "@type": "PostalAddress",
      postalCode: "141-0031",
      addressRegion: "東京都",
      addressLocality: "品川区",
      streetAddress: "西五反田八丁目1番13号 5階",
      addressCountry: "JP",
    },
  };
}

export function websiteJsonLd(): JsonLdObject {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_NAME,
    alternateName: COMPANY.name,
    url: siteUrl("/"),
    inLanguage: "ja",
  };
}

export function breadcrumbJsonLd(
  entries: readonly BreadcrumbEntry[],
): JsonLdObject {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: entries.map((entry, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: entry.name,
      item: siteUrl(entry.path),
    })),
  };
}

export function faqJsonLd(faqs: readonly FaqItem[]): JsonLdObject {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

export function serviceJsonLd(params: {
  readonly name: string;
  readonly description: string;
  readonly path: string;
  readonly serviceType: string;
  readonly areaServed?: string;
  readonly priceText?: string;
}): JsonLdObject {
  const base: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: params.name,
    description: params.description,
    serviceType: params.serviceType,
    url: siteUrl(params.path),
    areaServed: params.areaServed ?? "JP",
    provider: {
      "@type": "Organization",
      name: COMPANY.name,
      url: siteUrl("/"),
    },
  };
  if (params.priceText) {
    base.offers = {
      "@type": "Offer",
      priceCurrency: "JPY",
      description: params.priceText,
      url: siteUrl(params.path),
    };
  }
  return base;
}

export function articleJsonLd(params: {
  readonly headline: string;
  readonly description: string;
  readonly path: string;
  readonly datePublished: string;
  readonly dateModified: string;
  readonly type?: "Article" | "BlogPosting";
}): JsonLdObject {
  return {
    "@context": "https://schema.org",
    "@type": params.type ?? "BlogPosting",
    headline: params.headline,
    description: params.description,
    url: siteUrl(params.path),
    mainEntityOfPage: siteUrl(params.path),
    datePublished: params.datePublished,
    dateModified: params.dateModified,
    inLanguage: "ja",
    author: {
      "@type": "Organization",
      name: COMPANY.name,
      url: siteUrl("/"),
    },
    publisher: {
      "@type": "Organization",
      name: COMPANY.name,
      logo: {
        "@type": "ImageObject",
        url: siteUrl("/images/logo.png"),
      },
    },
  };
}
