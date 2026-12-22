import { AskAiWidget } from "@/components/ask-ai-widget";
import { JsonLdScripts } from "@/components/json-ld";
import { MobileActionBar } from "@/components/mobile-action-bar";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import type { JsonLdNode } from "@/lib/json-ld";
import { assetUrl, getSiteSpec } from "@/lib/site-spec";

interface SiteShellProps {
  readonly children: React.ReactNode;
  readonly jsonLd?: readonly JsonLdNode[];
  readonly minimalChrome?: boolean;
}

export function SiteShell({
  children,
  jsonLd = [],
  minimalChrome = false,
}: SiteShellProps) {
  const spec = getSiteSpec();

  return (
    <div className="flex min-h-screen flex-col">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-[var(--color-primary)] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        本文へ移動
      </a>
      <JsonLdScripts items={jsonLd} />
      <SiteHeader
        brandName={spec.company_profile.brand_name}
        logoSrc={assetUrl(spec.company_profile.logo_asset)}
        tagline={spec.header.logo_top_tagline}
        navItems={spec.header.nav_items}
        primaryCta={spec.header.primary_cta}
        secondaryCta={spec.header.secondary_cta}
        minimal={minimalChrome}
      />
      <main id="main-content" className="flex-1">
        {children}
      </main>
      <SiteFooter minimal={minimalChrome} />
      {!minimalChrome && spec.header.mobile_action_bar === true ? (
        <MobileActionBar primary={spec.header.primary_cta} secondary={spec.header.secondary_cta} />
      ) : null}
      {!minimalChrome ? <AskAiWidget /> : null}
    </div>
  );
}
