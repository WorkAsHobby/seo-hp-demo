import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { CtaBand } from "@/components/cta-band";
import { SiteShell } from "@/components/site-shell";
import { SolutionLpView } from "@/components/solution-lp-view";
import { breadcrumbJsonLd, organizationJsonLd } from "@/lib/json-ld";
import { buildPageMetadata } from "@/lib/metadata";
import { getIndustryLpBySlug, getSiteSpec } from "@/lib/site-spec";

export function generateStaticParams(): { slug?: string[] }[] {
  const lps = getSiteSpec().industry_lps;
  return [{ slug: [] }, ...lps.map((lp) => ({ slug: [lp.slug] }))];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug?: string[] }>;
}) {
  const { slug } = await params;
  const spec = getSiteSpec();
  if (!slug || slug.length === 0) {
    return buildPageMetadata(
      {
        title: `業種別支援一覧｜${spec.company_profile.brand_name}`,
        description: `${spec.company_profile.legal_name}が対応する業種別の業務改善・導入支援のご案内です。`,
        h1: "業種別支援のご案内",
      },
      "/industry/",
    );
  }
  if (slug.length === 1) {
    const lp = getIndustryLpBySlug(slug[0]);
    if (lp) {
      return buildPageMetadata(lp.seo_meta, lp.url_path);
    }
  }
  return {};
}

export default async function IndustryCatchAllPage({
  params,
}: {
  params: Promise<{ slug?: string[] }>;
}) {
  const { slug } = await params;
  const spec = getSiteSpec();

  if (!slug || slug.length === 0) {
    const breadcrumbs = [
      { name: "ホーム", path: "/" },
      { name: "業種別支援", path: "/industry/" },
    ] as const;

    return (
      <SiteShell jsonLd={[organizationJsonLd(), breadcrumbJsonLd(breadcrumbs)]}>
        <Breadcrumbs entries={breadcrumbs} />
        <section className="section-pad bg-[var(--color-surface-light)]">
          <div className="container-main max-w-4xl">
            <div className="brand-accent-rule mb-5 w-12" />
            <h1 className="text-3xl font-bold tracking-tight text-[var(--color-primary)] md:text-4xl">
              業種別支援のご案内
            </h1>
            {spec.industry_lps.length > 0 ? (
              <div className="mt-8 grid gap-5 md:grid-cols-2">
                {spec.industry_lps.map((lp) => (
                  <Link
                    key={lp.slug}
                    href={lp.url_path}
                    className="group rounded-2xl border border-[var(--color-border-subtle)] bg-[var(--color-surface-tint)]/60 p-6 transition-colors hover:border-[var(--color-primary)]/40 hover:bg-white"
                  >
                    <h2 className="text-lg font-bold text-[var(--color-primary)] group-hover:text-[var(--color-contrast-cta)]">
                      {lp.industry_name}
                    </h2>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--color-text-muted)]">
                      {lp.lead}
                    </p>
                    <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-[var(--color-contrast-cta)]">
                      <span>詳細を見る</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                  </Link>
                ))}
              </div>
            ) : (
              <div className="mt-6 rounded-2xl border border-[var(--color-border-subtle)] bg-[var(--color-surface-tint)]/60 p-7">
                <p className="text-sm leading-relaxed text-[var(--color-text-muted)]">
                  各業種の業務特性に合わせて個別にご支援しています。具体的な支援内容・標準料金はサービス一覧または無料相談よりご確認ください。
                </p>
                <div className="mt-5 flex flex-wrap gap-3">
                  <Link href="/service/" className="btn-cta-secondary text-sm">
                    サービス一覧を見る
                  </Link>
                  <Link
                    href={spec.forms.customer_contact.url}
                    className="btn-cta-primary text-sm"
                  >
                    無料相談を申し込む
                  </Link>
                </div>
              </div>
            )}
          </div>
        </section>
        <CtaBand />
      </SiteShell>
    );
  }

  if (slug.length !== 1) {
    notFound();
  }

  const lp = getIndustryLpBySlug(slug[0]);
  if (!lp) {
    notFound();
  }
  return <SolutionLpView mode="industry" lp={lp} />;
}
