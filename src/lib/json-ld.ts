import type { ColumnArticle } from "@/lib/columns";
import {
  canonicalUrl,
  getSiteSpec,
  type ServiceSpec,
} from "@/lib/site-spec";

export type JsonLdNode = Record<string, unknown>;

export interface BreadcrumbEntry {
  readonly name: string;
  readonly path: string;
}

export interface SimpleFaq {
  readonly draft?: boolean;
  readonly question: string;
  readonly answer: string;
}

export function organizationJsonLd(): JsonLdNode {
  const spec = getSiteSpec();
  const cp = spec.company_profile;
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: cp.legal_name,
    alternateName: cp.brand_name,
    url: canonicalUrl("/"),
    logo: canonicalUrl(cp.logo_asset),
    ...(cp.founding_year ? { foundingDate: cp.founding_year } : {}),
    founder: {
      "@type": "Person",
      name: cp.representative.name,
      jobTitle: cp.representative.title,
    },
    address: {
      "@type": "PostalAddress",
      postalCode: cp.headquarters.postal_code,
      addressRegion: cp.headquarters.prefecture,
      streetAddress: cp.headquarters.address_display,
      addressCountry: "JP",
    },
    description: cp.footer_aio_summary.body,
    ...(cp.same_as && cp.same_as.length > 0 ? { sameAs: [...cp.same_as] } : {}),
    ...(cp.knows_about && cp.knows_about.length > 0 ? { knowsAbout: [...cp.knows_about] } : {}),
  };
}

export function webSiteJsonLd(): JsonLdNode {
  const spec = getSiteSpec();
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: spec.company_profile.legal_name,
    alternateName: spec.company_profile.brand_name,
    url: canonicalUrl("/"),
    inLanguage: "ja",
  };
}

export function serviceJsonLd(service: ServiceSpec): JsonLdNode {
  const spec = getSiteSpec();
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.name,
    description: service.short_summary,
    url: canonicalUrl(service.url_path),
    provider: {
      "@type": "Organization",
      name: spec.company_profile.legal_name,
      url: canonicalUrl("/"),
    },
    areaServed: {
      "@type": "Country",
      name: "日本",
    },
    offers: {
      "@type": "Offer",
      description: `${service.pricing_guide.display_text} / ${service.pricing_guide.contract_term_note}`,
    },
  };
}

export function faqPageJsonLd(faqs: readonly SimpleFaq[]): JsonLdNode {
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

export function breadcrumbJsonLd(entries: readonly BreadcrumbEntry[]): JsonLdNode {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: entries.map((entry, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: entry.name,
      item: canonicalUrl(entry.path),
    })),
  };
}

export function articleJsonLd(article: ColumnArticle): JsonLdNode {
  const spec = getSiteSpec();
  const ogImagePath =
    article.og_image?.trim() || spec.seo_aio.og_image || "/assets/og-default.png";
  const imageUrl = ogImagePath.startsWith("http")
    ? ogImagePath
    : canonicalUrl(ogImagePath);

  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.seo_meta.description,
    image: imageUrl,
    datePublished: article.published_at,
    dateModified: article.updated_at,
    inLanguage: "ja",
    mainEntityOfPage: canonicalUrl(`/column/${article.slug}/`),
    author: {
      "@type": "Organization",
      name: article.author || spec.company_profile.legal_name,
    },
    publisher: {
      "@type": "Organization",
      name: spec.company_profile.legal_name,
      logo: {
        "@type": "ImageObject",
        url: canonicalUrl(spec.company_profile.logo_asset),
      },
    },
  };
}
