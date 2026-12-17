import Link from "next/link";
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

      <section className="bg-[var(--color-surface-tint)] py-12 md:py-20">
        <div className="container-main max-w-4xl">
          <div className="wah-accent-rule mb-5 w-12" />
          <h1 className="text-3xl font-bold tracking-tight text-[#121213]">
            {spec.pages_meta.legal.h1}
          </h1>
          <p className="mt-3 text-sm text-[var(--color-text-muted)]">
            特定商取引に関する法律に基づき、以下のとおり表示します。
          </p>

          <div className="mt-8 rounded-2xl border border-[var(--color-border-subtle)] bg-white p-6 sm:p-10">
            <dl className="divide-y divide-[var(--color-border-subtle)] text-sm">
              {spec.legal_pages.tokushoho_rows.map((row) => (
                <div
                  key={row.label}
                  className="grid gap-2 py-4 sm:grid-cols-4 sm:gap-6"
                >
                  <dt className="font-bold text-[#121213]">{row.label}</dt>
                  <dd className="leading-[1.85] text-[var(--color-text-muted)] sm:col-span-3">
                    {row.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="mt-6 flex flex-wrap gap-6 text-sm">
            <Link href="/legal/terms/" className="inline-text-link">
              利用規約を見る
            </Link>
            <Link href="/privacy/" className="inline-text-link">
              プライバシーポリシーを見る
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
