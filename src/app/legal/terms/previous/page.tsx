import { Breadcrumbs } from "@/components/breadcrumbs";
import { SiteShell } from "@/components/site-shell";
import { breadcrumbJsonLd, organizationJsonLd } from "@/lib/json-ld";
import { buildPageMetadata } from "@/lib/metadata";
import { getSiteSpec } from "@/lib/site-spec";

export function generateMetadata() {
  const spec = getSiteSpec();
  return buildPageMetadata(spec.pages_meta.terms, "/legal/terms/previous/", { noindex: true });
}

export default function TermsPreviousPage() {
  const spec = getSiteSpec();
  const breadcrumbs = [
    { name: "ホーム", path: "/" },
    { name: "利用規約", path: "/legal/terms/previous/" },
  ] as const;

  const jsonLd = [organizationJsonLd(), breadcrumbJsonLd(breadcrumbs)];

  return (
    <SiteShell jsonLd={jsonLd}>
      <Breadcrumbs entries={breadcrumbs} />
      <section className="section-pad bg-[var(--color-surface-light)]">
        <div className="container-main max-w-3xl">
          <h1 className="text-2xl font-bold tracking-tight text-[var(--color-primary)] sm:text-3xl">
            {spec.pages_meta.terms.h1}
          </h1>


          <div className="mt-8 space-y-8">
            {spec.legal_pages.terms_sections_previous.map((sec) => (
              <section key={sec.title}>
                <h2 className="text-lg font-bold text-[var(--color-primary)]">
                  {sec.title}
                </h2>
                <p className="mt-2.5 whitespace-pre-line text-sm leading-[1.9] text-[var(--color-text-muted)]">
                  {sec.body}
                </p>
              </section>
            ))}
          </div>

        </div>
      </section>
    </SiteShell>
  );
}
