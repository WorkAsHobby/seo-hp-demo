import Link from "next/link";
import { ArrowRight, Calendar, Clock } from "lucide-react";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { ColumnBottomLinks } from "@/components/column-bottom-links";
import { CtaBand } from "@/components/cta-band";
import { SiteShell } from "@/components/site-shell";
import { breadcrumbJsonLd, organizationJsonLd } from "@/lib/json-ld";
import { buildPageMetadata } from "@/lib/metadata";
import { getSiteSpec } from "@/lib/site-spec";

export function generateMetadata() {
  const spec = getSiteSpec();
  return buildPageMetadata(spec.pages_meta.column, "/column/");
}

export default function ColumnIndexPage() {
  const spec = getSiteSpec();
  const breadcrumbs = [
    { name: "ホーム", path: "/" },
    { name: "実務コラム", path: "/column/" },
  ] as const;

  const jsonLd = [organizationJsonLd(), breadcrumbJsonLd(breadcrumbs)];

  return (
    <SiteShell jsonLd={jsonLd}>
      <Breadcrumbs entries={breadcrumbs} />

      <section className="bg-white py-12 md:py-20">
        <div className="container-main max-w-4xl">
          <div className="wah-accent-rule mb-5 w-12" />
          <h1 className="text-3xl font-bold tracking-tight text-[#121213] md:text-4xl">
            {spec.pages_meta.column.h1}
          </h1>
          <p className="mt-4 text-[15px] leading-[1.85] text-[var(--color-text-muted)] md:text-base">
            中堅・中小企業の経営者・事業責任者様に向けて、法人AI導入の定着手順、支援会社の選び方と費用相場、AIエージェントの判断境界設計を実務目線で解説しています。
          </p>
        </div>
      </section>

      <section className="section-pad bg-[var(--color-surface-tint)]">
        <div className="container-main">
          <div className="grid gap-6 md:grid-cols-3">
            {spec.column_config.articles_meta.map((article) => (
              <Link
                key={article.slug}
                href={`/column/${article.slug}/`}
                className="group flex flex-col justify-between rounded-2xl border border-[var(--color-border-subtle)] bg-white p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#121213]/35 hover:shadow-[0_10px_28px_rgba(18,18,19,0.06)]"
              >
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--color-text-muted)]">
                    <span className="rounded-full bg-[var(--color-surface-tint)] px-2.5 py-0.5 font-semibold text-[#121213]">
                      {article.category}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                      <time dateTime={article.published_at}>
                        {article.published_at}
                      </time>
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                      約{article.reading_minutes}分
                    </span>
                  </div>
                  <h2 className="mt-3.5 text-lg font-bold leading-snug text-[#121213] group-hover:text-[var(--color-contrast-cta)]">
                    {article.title}
                  </h2>
                  <p className="mt-2.5 text-sm leading-relaxed text-[var(--color-text-muted)]">
                    {article.lead}
                  </p>
                </div>
                <span className="mt-5 inline-flex items-center gap-1 text-xs font-bold text-[var(--color-contrast-cta)]">
                  <span>記事を読む</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>

          <ColumnBottomLinks />
        </div>
      </section>

      <CtaBand />
    </SiteShell>
  );
}
