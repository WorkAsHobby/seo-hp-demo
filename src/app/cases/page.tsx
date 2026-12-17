import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { CtaBand } from "@/components/cta-band";
import { SiteShell } from "@/components/site-shell";
import { breadcrumbJsonLd, organizationJsonLd } from "@/lib/json-ld";
import { buildPageMetadata } from "@/lib/metadata";
import { assetUrl, getSiteSpec } from "@/lib/site-spec";

export function generateMetadata() {
  const spec = getSiteSpec();
  return buildPageMetadata(spec.pages_meta.cases, "/cases/");
}

export default function CasesPage() {
  const spec = getSiteSpec();
  const breadcrumbs = [
    { name: "ホーム", path: "/" },
    { name: "支援モデル・導入事例", path: "/cases/" },
  ] as const;

  const jsonLd = [organizationJsonLd(), breadcrumbJsonLd(breadcrumbs)];

  return (
    <SiteShell jsonLd={jsonLd}>
      <Breadcrumbs entries={breadcrumbs} />

      <section className="bg-white py-12 md:py-20">
        <div className="container-main max-w-4xl">
          <div className="wah-accent-rule mb-5 w-12" />
          <h1 className="text-3xl font-bold tracking-tight text-[#121213] md:text-4xl">
            {spec.pages_meta.cases.h1}
          </h1>
          <p className="mt-4 text-[15px] leading-[1.85] text-[var(--color-text-muted)] md:text-base">
            中堅・中小企業の法人営業・バックオフィス・マーケティング部門におけるAI業務実装およびAIエージェント運用の支援モデルです。導入前の課題、実施ステップ、納品する実務資産、着手前に合意する評価指標（KPI）を個別ページでご覧いただけます。
          </p>
        </div>
      </section>

      <section className="section-pad bg-[var(--color-surface-tint)]">
        <div className="container-main grid gap-6 md:grid-cols-3">
          {spec.cases.map((item) => (
            <Link
              key={item.slug}
              href={`/cases/${item.slug}/`}
              className="group flex flex-col overflow-hidden rounded-2xl border border-[var(--color-border-subtle)] bg-white transition-all duration-200 hover:-translate-y-0.5 hover:border-[#121213]/35 hover:shadow-[0_12px_32px_rgba(18,18,19,0.06)]"
            >
              <div className="overflow-hidden bg-[var(--color-surface-tint)]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={assetUrl(item.thumbnail_asset)}
                  alt={item.title}
                  width={640}
                  height={380}
                  className="aspect-[16/10] w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
              </div>
              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <span className="inline-block rounded-full bg-[var(--color-surface-tint)] px-3 py-1 text-xs font-semibold text-[#121213]">
                    {item.industry}
                  </span>
                  <h2 className="mt-3 text-lg font-bold leading-snug text-[#121213] group-hover:text-[var(--color-contrast-cta)]">
                    {item.title}
                  </h2>
                  <p className="mt-2.5 text-sm leading-relaxed text-[var(--color-text-muted)]">
                    {item.result_summary}
                  </p>
                </div>
                <div className="mt-5 border-t border-[var(--color-border-subtle)] pt-4">
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-[var(--color-contrast-cta)]">
                    <span>詳細・確認指標を見る</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <CtaBand />
    </SiteShell>
  );
}
