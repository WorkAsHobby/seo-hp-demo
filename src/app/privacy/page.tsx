import { Breadcrumbs } from "@/components/breadcrumbs";
import { SiteShell } from "@/components/site-shell";
import { breadcrumbJsonLd, organizationJsonLd } from "@/lib/json-ld";
import { buildPageMetadata } from "@/lib/metadata";
import { getSiteSpec } from "@/lib/site-spec";

export function generateMetadata() {
  const spec = getSiteSpec();
  return buildPageMetadata(spec.pages_meta.privacy, "/privacy/");
}

export default function PrivacyPage() {
  const spec = getSiteSpec();
  const breadcrumbs = [
    { name: "ホーム", path: "/" },
    { name: "プライバシーポリシー", path: "/privacy/" },
  ] as const;

  const jsonLd = [organizationJsonLd(), breadcrumbJsonLd(breadcrumbs)];

  return (
    <SiteShell jsonLd={jsonLd}>
      <Breadcrumbs entries={breadcrumbs} />
      <section className="section-pad bg-[var(--color-surface-light)]">
        <div className="container-main max-w-3xl">
          <h1 className="text-2xl font-bold tracking-tight text-[var(--color-primary)] sm:text-3xl">
            {spec.pages_meta.privacy.h1}
          </h1>
          <p className="mt-2 text-xs text-[var(--color-text-muted)]">
            {spec.legal_pages.privacy_enacted_date}
          </p>

          <div className="mt-8 space-y-8">
            {spec.legal_pages.privacy_articles.map((article) => (
              <section key={article.title}>
                <h2 className="text-lg font-bold text-[var(--color-primary)]">
                  {article.title}
                </h2>
                <div className="mt-3 space-y-3 text-sm leading-[1.9] text-[var(--color-text-muted)]">
                  {article.paragraphs.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </div>
              </section>
            ))}
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
