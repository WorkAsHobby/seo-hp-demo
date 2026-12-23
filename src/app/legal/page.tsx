import { Breadcrumbs } from "@/components/breadcrumbs";
import { SiteShell } from "@/components/site-shell";
import { breadcrumbJsonLd, organizationJsonLd } from "@/lib/json-ld";
import { buildPageMetadata } from "@/lib/metadata";
import { getSiteSpec } from "@/lib/site-spec";

export function generateMetadata() {
  const spec = getSiteSpec();
  return buildPageMetadata(spec.pages_meta.legal, "/legal/");
}

export default function LegalPage() {
  const spec = getSiteSpec();
  const breadcrumbs = [
    { name: "ホーム", path: "/" },
    { name: "特定商取引法に基づく表記", path: "/legal/" },
  ] as const;

  const jsonLd = [organizationJsonLd(), breadcrumbJsonLd(breadcrumbs)];

  return (
    <SiteShell jsonLd={jsonLd}>
      <Breadcrumbs entries={breadcrumbs} />
      <section className="section-pad bg-[var(--color-surface-light)]">
        <div className="container-main max-w-3xl">
          <h1 className="text-2xl font-bold tracking-tight text-[var(--color-primary)] sm:text-3xl">
            {spec.pages_meta.legal.h1}
          </h1>

          <div className="mt-8 rounded-2xl border border-[var(--color-border-subtle)] bg-white p-6 sm:p-8">
            <dl className="divide-y divide-[var(--color-border-subtle)] text-sm">
              {spec.legal_pages.tokushoho_rows.map((row) => (
                <div key={row.label} className="grid gap-2 py-4 sm:grid-cols-3">
                  <dt className="font-bold text-[var(--color-primary)]">
                    {row.label}
                  </dt>
                  <dd className="whitespace-pre-line text-[var(--color-text-muted)] sm:col-span-2">
                    {row.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
