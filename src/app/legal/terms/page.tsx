import { Breadcrumbs } from "@/components/breadcrumbs";
import { SiteShell } from "@/components/site-shell";
import { breadcrumbJsonLd, organizationJsonLd } from "@/lib/json-ld";
import { buildPageMetadata } from "@/lib/metadata";
import { getSiteSpec } from "@/lib/site-spec";

export function generateMetadata() {
  const spec = getSiteSpec();
  return buildPageMetadata(spec.pages_meta.terms, "/legal/terms/");
}

export default function TermsPage() {
  const spec = getSiteSpec();
  const breadcrumbs = [
    { name: "ホーム", path: "/" },
    { name: "利用規約", path: "/legal/terms/" },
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

          {/* PREVIOUS-TERMS-LINK:START（2027年1月25日の適用後は、この区画と previous/ フォルダを削除する） */}
          <p className="mt-4 text-sm">
            <a
              href="/legal/terms/previous/"
              className="underline underline-offset-4 text-[var(--color-text-muted)]"
            >
              2027年1月24日までに適用される規約
            </a>
          </p>
          {/* PREVIOUS-TERMS-LINK:END */}

          <div className="mt-8 space-y-8">
            {spec.legal_pages.terms_sections.map((sec) => (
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

          <p className="mt-10 text-sm text-[var(--color-text-muted)]">
            改定後の本規約は、2027年1月25日から適用します。
          </p>
        </div>
      </section>
    </SiteShell>
  );
}
