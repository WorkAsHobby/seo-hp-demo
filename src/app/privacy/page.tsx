import Link from "next/link";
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
  const cp = spec.company_profile;
  const breadcrumbs = [
    { name: "ホーム", path: "/" },
    { name: "プライバシーポリシー", path: "/privacy/" },
  ] as const;

  const jsonLd = [organizationJsonLd(), breadcrumbJsonLd(breadcrumbs)];

  return (
    <SiteShell jsonLd={jsonLd}>
      <Breadcrumbs entries={breadcrumbs} />

      <section className="bg-[var(--color-surface-tint)] py-12 md:py-20">
        <div className="container-main max-w-4xl">
          <div className="wah-accent-rule mb-5 w-12" />
          <h1 className="text-3xl font-bold tracking-tight text-[#121213]">
            {spec.pages_meta.privacy.h1}
          </h1>
          <p className="mt-3 text-sm text-[var(--color-text-muted)]">
            {cp.legal_name}における個人情報の取り扱いについて、以下のとおり定めます。
          </p>

          <div className="mt-8 space-y-8 rounded-2xl border border-[var(--color-border-subtle)] bg-white p-6 sm:p-10">
            {spec.legal_pages.privacy_articles.map((article) => (
              <article key={article.title}>
                <h2 className="text-base font-bold text-[#121213] sm:text-lg">
                  {article.title}
                </h2>
                <div className="mt-3 space-y-3 text-sm leading-[1.9] text-[var(--color-text-muted)]">
                  {article.paragraphs.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </div>
              </article>
            ))}

            <div className="border-t border-[var(--color-border-subtle)] pt-6 text-xs leading-relaxed text-[var(--color-text-muted)]">
              <p>{spec.legal_pages.privacy_enacted_date}</p>
              <p className="mt-1 font-semibold text-[#121213]">{cp.legal_name}</p>
              <p>
                〒{cp.headquarters.postal_code} {cp.headquarters.address_display}
              </p>
              <p className="mt-2">
                <Link href="/contact/" className="inline-text-link">
                  お問い合わせフォームへ
                </Link>
              </p>
            </div>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
