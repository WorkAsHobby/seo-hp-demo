import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Check } from "lucide-react";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { CtaBand } from "@/components/cta-band";
import { SiteShell } from "@/components/site-shell";
import { breadcrumbJsonLd, organizationJsonLd } from "@/lib/json-ld";
import { buildPageMetadata } from "@/lib/metadata";
import {
  assetUrl,
  getCaseBySlug,
  getServiceBySlug,
  getSiteSpec,
} from "@/lib/site-spec";

export function generateStaticParams() {
  return getSiteSpec().cases.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const item = getCaseBySlug(slug);
  if (!item) return {};
  return buildPageMetadata(item.seo_meta, `/cases/${item.slug}/`);
}

export default async function CaseDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const item = getCaseBySlug(slug);
  if (!item) {
    notFound();
  }

  const spec = getSiteSpec();
  const relatedServices = item.related_service_slugs.map((s) =>
    getServiceBySlug(s as "ai" | "sales-enablement" | "staffing" | "bootcamp"),
  );
  const otherCases = spec.cases.filter((c) => c.slug !== item.slug);
  const relatedColumns = spec.column_config.articles_meta.filter((a) =>
    item.related_column_slugs.includes(a.slug),
  );

  const breadcrumbs = [
    { name: "ホーム", path: "/" },
    { name: "支援モデル・導入事例", path: "/cases/" },
    { name: item.title, path: `/cases/${item.slug}/` },
  ] as const;

  const jsonLd = [organizationJsonLd(), breadcrumbJsonLd(breadcrumbs)];

  return (
    <SiteShell jsonLd={jsonLd}>
      <Breadcrumbs entries={breadcrumbs} />

      <section className="bg-white py-12 md:py-16">
        <div className="container-main max-w-4xl">
          <span className="inline-block rounded-full bg-[var(--color-surface-tint)] px-3.5 py-1 text-xs font-bold text-[#121213]">
            {item.industry}
          </span>
          <h1 className="mt-4 text-2xl font-bold leading-snug tracking-tight text-[#121213] sm:text-4xl">
            {item.seo_meta.h1}
          </h1>

          <div className="mt-6 overflow-hidden rounded-2xl border border-[var(--color-border-subtle)] bg-[var(--color-surface-tint)]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={assetUrl(item.thumbnail_asset)}
              alt={item.title}
              width={960}
              height={540}
              className="aspect-[16/9] w-full object-cover"
            />
          </div>

          <dl className="mt-8 grid gap-4 rounded-2xl border border-[var(--color-border-subtle)] bg-[var(--color-surface-tint)] p-6 sm:grid-cols-2">
            <div>
              <dt className="text-xs font-bold text-[var(--color-text-muted)]">
                対象部門・モデル
              </dt>
              <dd className="mt-1 text-sm font-semibold text-[#121213]">
                {item.client_display}
              </dd>
            </div>
            <div>
              <dt className="text-xs font-bold text-[var(--color-text-muted)]">
                標準支援期間
              </dt>
              <dd className="mt-1 text-sm font-semibold text-[#121213]">
                {item.period}
              </dd>
            </div>
            <div>
              <dt className="text-xs font-bold text-[var(--color-text-muted)]">
                導入前の状態（Before）
              </dt>
              <dd className="mt-1 text-sm font-semibold text-[#121213]">
                {item.before_state}
              </dd>
            </div>
            <div>
              <dt className="text-xs font-bold text-[var(--color-contrast-cta)]">
                定着後の状態（After）
              </dt>
              <dd className="mt-1 text-sm font-bold text-[#121213]">
                {item.after_state}
              </dd>
            </div>
          </dl>
        </div>
      </section>

      <section className="section-pad bg-[var(--color-surface-tint)]">
        <div className="container-main max-w-4xl space-y-10">
          <div className="rounded-2xl border border-[var(--color-border-subtle)] bg-white p-6 sm:p-8">
            <h2 className="text-xl font-bold text-[#121213]">1. 導入前の課題</h2>
            <p className="mt-3 text-[15px] leading-[1.9] text-[var(--color-text-muted)]">
              {item.challenge}
            </p>
          </div>

          <div className="rounded-2xl border border-[var(--color-border-subtle)] bg-white p-6 sm:p-8">
            <h2 className="text-xl font-bold text-[#121213]">2. ご支援内容と進め方</h2>
            <ul className="mt-4 space-y-3">
              {item.actions.map((action, idx) => (
                <li
                  key={action}
                  className="flex items-start gap-3 text-[15px] leading-relaxed text-[#121213]"
                >
                  <span className="font-num mt-0.5 text-sm font-bold text-[var(--color-brand-coral)]">
                    0{idx + 1}
                  </span>
                  <span>{action}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <div className="rounded-2xl border border-[var(--color-border-subtle)] bg-white p-6">
              <h2 className="text-lg font-bold text-[#121213]">
                3. 整備・納品する実務資産
              </h2>
              <ul className="mt-4 space-y-2.5">
                {item.deliverables.map((deliv) => (
                  <li
                    key={deliv}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-[#121213]"
                  >
                    <Check
                      className="mt-1 h-4 w-4 shrink-0 text-[var(--color-contrast-cta)]"
                      aria-hidden="true"
                    />
                    <span>{deliv}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-[var(--color-border-subtle)] bg-white p-6">
              <h2 className="text-lg font-bold text-[#121213]">
                4. 着手前に合意する主要確認指標（KPI）
              </h2>
              <ul className="mt-4 space-y-2.5">
                {item.kpis.map((kpi) => (
                  <li
                    key={kpi}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-[#121213]"
                  >
                    <Check
                      className="mt-1 h-4 w-4 shrink-0 text-[#0d7596]"
                      aria-hidden="true"
                    />
                    <span>{kpi}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="rounded-2xl border border-[var(--color-border-subtle)] bg-white p-6 sm:p-8">
            <h2 className="text-lg font-bold text-[#121213]">
              関連するサービス・支援ページ
            </h2>
            <div className="mt-4 flex flex-wrap gap-3">
              {relatedServices.map((service) => (
                <Link
                  key={service.slug}
                  href={service.url_path}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#121213]/20 px-4 py-2 text-xs font-bold text-[#121213] hover:bg-[#121213] hover:text-white"
                >
                  <span>{service.name}</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              ))}
              <Link
                href={item.solution_url}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#121213]/20 px-4 py-2 text-xs font-bold text-[#121213] hover:bg-[#121213] hover:text-white"
              >
                <span>{item.solution_label}</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>

            {relatedColumns.length > 0 ? (
              <div className="mt-6 border-t border-[var(--color-border-subtle)] pt-5">
                <p className="text-xs font-bold text-[var(--color-text-muted)]">
                  関連コラム
                </p>
                <ul className="mt-2.5 space-y-2">
                  {relatedColumns.map((col) => (
                    <li key={col.slug}>
                      <Link
                        href={`/column/${col.slug}/`}
                        className="inline-text-link text-sm"
                      >
                        {col.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </div>

          <div>
            <h2 className="text-xl font-bold text-[#121213]">他の支援モデル</h2>
            <div className="mt-4 grid gap-4 md:grid-cols-2">
              {otherCases.map((other) => (
                <Link
                  key={other.slug}
                  href={`/cases/${other.slug}/`}
                  className="rounded-2xl border border-[var(--color-border-subtle)] bg-white p-5 transition-colors hover:border-[#121213]/40"
                >
                  <span className="text-xs font-bold text-[var(--color-contrast-cta)]">
                    {other.industry}
                  </span>
                  <p className="mt-1.5 text-sm font-bold text-[#121213]">
                    {other.title}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CtaBand />
    </SiteShell>
  );
}
