import Link from "next/link";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { SiteShell } from "@/components/site-shell";
import { breadcrumbJsonLd, organizationJsonLd } from "@/lib/json-ld";
import { buildPageMetadata } from "@/lib/metadata";
import { getSiteSpec } from "@/lib/site-spec";

export function generateMetadata() {
  const spec = getSiteSpec();
  return buildPageMetadata(spec.pages_meta.terms, "/legal/terms/");
}

export default function LegalTermsPage() {
  const spec = getSiteSpec();
  const breadcrumbs = [
    { name: "ホーム", path: "/" },
    { name: "特定商取引法に基づく表記", path: "/legal/" },
    { name: "利用規約", path: "/legal/terms/" },
  ] as const;

  const jsonLd = [organizationJsonLd(), breadcrumbJsonLd(breadcrumbs)];

  return (
    <SiteShell jsonLd={jsonLd}>
      <Breadcrumbs entries={breadcrumbs} />

      <section className="bg-[var(--color-surface-tint)] py-12 md:py-20">
        <div className="container-main max-w-4xl">
          <div className="wah-accent-rule mb-5 w-12" />
          <h1 className="text-3xl font-bold tracking-tight text-[#121213]">
            {spec.pages_meta.terms.h1}
          </h1>
          <p className="mt-3 text-sm text-[var(--color-text-muted)]">
            {spec.company_profile.legal_name}が提供する各サービスの利用条件の概要です。
          </p>

          <div className="mt-8 space-y-7 rounded-2xl border border-[var(--color-border-subtle)] bg-white p-6 sm:p-10">
            {spec.legal_pages.terms_sections.map((sec) => (
              <article key={sec.title}>
                <h2 className="text-base font-bold text-[#121213] sm:text-lg">
                  {sec.title}
                </h2>
                <p className="mt-2.5 text-sm leading-[1.9] text-[var(--color-text-muted)]">
                  {sec.body}
                </p>
              </article>
            ))}
          </div>

          <div className="mt-6 flex flex-wrap gap-6 text-sm">
            <Link href="/legal/" className="inline-text-link">
              特定商取引法に基づく表記へ
            </Link>
            <Link href="/privacy/" className="inline-text-link">
              プライバシーポリシーへ
            </Link>
            <Link href="/contact/" className="inline-text-link">
              お問い合わせフォームへ
            </Link>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
