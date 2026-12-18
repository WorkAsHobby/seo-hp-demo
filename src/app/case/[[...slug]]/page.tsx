import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Check } from "lucide-react";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { CtaBand } from "@/components/cta-band";
import { SiteShell } from "@/components/site-shell";
import { getPublishedColumns } from "@/lib/columns";
import { breadcrumbJsonLd, organizationJsonLd } from "@/lib/json-ld";
import { buildPageMetadata } from "@/lib/metadata";
import {
  assetUrl,
  getCaseBySlug,
  getServiceBySlug,
  getServiceModelBySlug,
  getSiteSpec,
} from "@/lib/site-spec";

export function generateStaticParams(): { slug?: string[] }[] {
  const spec = getSiteSpec();
  const params: { slug?: string[] }[] = [{ slug: [] }];
  if (spec.cases.length > 0) {
    for (const c of spec.cases) {
      params.push({ slug: [c.slug] });
    }
  } else {
    for (const m of spec.service_models ?? []) {
      params.push({ slug: [m.slug] });
    }
  }
  return params;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug?: string[] }>;
}) {
  const { slug } = await params;
  const spec = getSiteSpec();
  if (!slug || slug.length === 0) {
    return buildPageMetadata(spec.pages_meta.case_index, "/case/");
  }
  if (slug.length === 1) {
    const item = getCaseBySlug(slug[0]);
    if (item) {
      return buildPageMetadata(item.seo_meta, `/case/${item.slug}/`);
    }
    const model = getServiceModelBySlug(slug[0]);
    if (model) {
      return buildPageMetadata(model.seo_meta, `/case/${model.slug}/`);
    }
  }
  return {};
}

export default async function CaseCatchAllPage({
  params,
}: {
  params: Promise<{ slug?: string[] }>;
}) {
  const { slug } = await params;
  const spec = getSiteSpec();
  const hasCases = spec.cases.length > 0;
  const serviceModels = spec.service_models ?? [];
  const indexLabel = hasCases ? "導入事例一覧" : "支援モデル・対応業務例";

  // Index Page: /case/
  if (!slug || slug.length === 0) {
    const breadcrumbs = [
      { name: "ホーム", path: "/" },
      { name: indexLabel, path: "/case/" },
    ] as const;

    const jsonLd = [organizationJsonLd(), breadcrumbJsonLd(breadcrumbs)];

    return (
      <SiteShell jsonLd={jsonLd}>
        <Breadcrumbs entries={breadcrumbs} />

        <section className="bg-[var(--color-surface-light)] py-12 md:py-20">
          <div className="container-main max-w-4xl">
            <div className="brand-accent-rule mb-5 w-12" />
            <h1 className="text-3xl font-bold tracking-tight text-[var(--color-primary)] md:text-4xl">
              {spec.pages_meta.case_index.h1}
            </h1>
            <p className="mt-4 text-[15px] leading-[1.85] text-[var(--color-text-muted)] md:text-base">
              {spec.pages_meta.case_index.description}
            </p>
          </div>
        </section>

        <section className="section-pad bg-[var(--color-surface-tint)]">
          <div className="container-main">
            {hasCases ? (
              <div
                className={`grid gap-6 ${
                  spec.cases.length === 1
                    ? "md:grid-cols-1"
                    : spec.cases.length === 2
                      ? "md:grid-cols-2"
                      : "md:grid-cols-3"
                }`}
              >
                {spec.cases.map((item) => (
                  <Link
                    key={item.slug}
                    href={`/case/${item.slug}/`}
                    className="group flex flex-col overflow-hidden rounded-2xl border border-[var(--color-border-subtle)] bg-white transition-all hover:-translate-y-0.5 hover:border-[var(--color-primary)]/40 hover:shadow-[0_12px_32px_rgba(19,41,75,0.06)]"
                  >
                    {item.thumbnail_asset && item.thumbnail_asset.trim() ? (
                      <div className="overflow-hidden bg-[var(--color-surface-tint)]">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={assetUrl(item.thumbnail_asset)}
                          alt={item.title}
                          width={640}
                          height={400}
                          className="aspect-[16/10] w-full object-cover"
                        />
                      </div>
                    ) : null}
                    <div className="flex flex-1 flex-col justify-between p-6">
                      <div>
                        <span className="inline-block rounded-full bg-[var(--color-surface-tint)] px-2.5 py-0.5 text-xs font-semibold text-[var(--color-primary)]">
                          {item.industry}
                        </span>
                        <h2 className="mt-3 text-base font-bold leading-snug text-[var(--color-primary)] group-hover:text-[var(--color-contrast-cta)]">
                          {item.title}
                        </h2>
                        <p className="mt-2 text-xs leading-relaxed text-[var(--color-text-muted)]">
                          {item.result_summary}
                        </p>
                      </div>
                      <span className="mt-5 inline-flex shrink-0 items-center gap-1 whitespace-nowrap text-xs font-bold text-[var(--color-contrast-cta)]">
                        <span>詳細を読む</span>
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            ) : serviceModels.length > 0 ? (
              <div
                className={`grid gap-6 ${
                  serviceModels.length === 1
                    ? "md:grid-cols-1"
                    : serviceModels.length === 2
                      ? "md:grid-cols-2"
                      : "md:grid-cols-2 lg:grid-cols-3"
                }`}
              >
                {serviceModels.map((model) => (
                  <Link
                    key={model.slug}
                    href={`/case/${model.slug}/`}
                    className="group flex flex-col justify-between rounded-2xl border border-[var(--color-border-subtle)] bg-white p-6 transition-all hover:-translate-y-0.5 hover:border-[var(--color-primary)]/40 hover:shadow-[0_12px_32px_rgba(19,41,75,0.06)]"
                  >
                    <div>
                      <span className="inline-block rounded-full bg-[var(--color-surface-tint)] px-3 py-1 text-xs font-semibold text-[var(--color-primary)]">
                        支援モデル｜{model.category}
                      </span>
                      <h2 className="mt-3.5 text-lg font-bold leading-snug text-[var(--color-primary)] group-hover:text-[var(--color-contrast-cta)]">
                        {model.title}
                      </h2>
                      <p className="mt-2.5 text-sm leading-relaxed text-[var(--color-text-muted)]">
                        {model.typical_challenge}
                      </p>
                      <p className="mt-4 border-t border-[var(--color-border-subtle)] pt-3 text-xs font-semibold text-[var(--color-text-primary)]">
                        想定範囲：{model.expected_scope}
                      </p>
                    </div>
                    <span className="mt-5 inline-flex shrink-0 items-center gap-1 whitespace-nowrap text-xs font-bold text-[var(--color-contrast-cta)]">
                      <span>対応ステップ・成果物を見る</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                  </Link>
                ))}
              </div>
            ) : (
              <div className="mx-auto max-w-2xl rounded-2xl border border-[var(--color-border-subtle)] bg-white p-8 text-center">
                <h2 className="text-xl font-bold text-[var(--color-primary)]">
                  貴社の対象業務に合わせた支援構成をご案内します
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[var(--color-text-muted)]">
                  公開許諾を得た導入事例は順次追加しています。個別業務への適用可否や進め方の詳細は、サービス一覧または無料相談にてご案内いたします。
                </p>
                <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
                  <Link href="/service/" className="btn-cta-secondary text-sm">
                    提供サービス・料金を見る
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

  const targetSlug = slug[0];

  // Detail Page (Case)
  const item = getCaseBySlug(targetSlug);
  if (item) {
    const relatedServices = item.related_service_slugs
      .map((s) => getServiceBySlug(s))
      .filter((s): s is NonNullable<typeof s> => Boolean(s));
    const otherCases = spec.cases.filter((c) => c.slug !== item.slug);
    const relatedColumns = getPublishedColumns().filter(
      (a) =>
        (item.related_column_slugs ?? []).includes(a.slug) ||
        (a.related_case_slugs ?? []).includes(item.slug),
    );

    const breadcrumbs = [
      { name: "ホーム", path: "/" },
      { name: "導入事例一覧", path: "/case/" },
      { name: item.title, path: `/case/${item.slug}/` },
    ] as const;

    const jsonLd = [organizationJsonLd(), breadcrumbJsonLd(breadcrumbs)];

    return (
      <SiteShell jsonLd={jsonLd}>
        <Breadcrumbs entries={breadcrumbs} />

        <section className="bg-[var(--color-surface-light)] py-12 md:py-16">
          <div className="container-main max-w-4xl">
            <span className="inline-block rounded-full bg-[var(--color-surface-tint)] px-3.5 py-1 text-xs font-bold text-[var(--color-primary)]">
              {item.industry}
            </span>
            <h1 className="mt-4 text-2xl font-bold leading-snug tracking-tight text-[var(--color-primary)] sm:text-4xl">
              {item.seo_meta.h1}
            </h1>

            {item.thumbnail_asset && item.thumbnail_asset.trim() ? (
              <div className="mt-6 overflow-hidden rounded-2xl border border-[var(--color-border-subtle)] bg-[var(--color-surface-tint)]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={assetUrl(item.thumbnail_asset)}
                  alt={item.title}
                  width={640}
                  height={400}
                  className="aspect-[16/10] w-full object-cover"
                />
              </div>
            ) : null}

            <dl className="mt-8 grid gap-4 rounded-2xl border border-[var(--color-border-subtle)] bg-[var(--color-surface-tint)] p-6 sm:grid-cols-2">
              <div>
                <dt className="text-xs font-bold text-[var(--color-text-muted)]">
                  対象企業
                </dt>
                <dd className="mt-1 text-sm font-semibold text-[var(--color-text-primary)]">
                  {item.client_display}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-bold text-[var(--color-text-muted)]">
                  実施期間
                </dt>
                <dd className="mt-1 text-sm font-semibold text-[var(--color-text-primary)]">
                  {item.period}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-bold text-[var(--color-text-muted)]">
                  導入前の状態（Before）
                </dt>
                <dd className="mt-1 text-sm font-semibold text-[var(--color-text-primary)]">
                  {item.before_state}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-bold text-[var(--color-contrast-cta)]">
                  導入後の成果（After）
                </dt>
                <dd className="mt-1 text-sm font-bold text-[var(--color-primary)]">
                  {item.after_state}
                </dd>
              </div>
            </dl>
          </div>
        </section>

        <section className="section-pad bg-[var(--color-surface-tint)]">
          <div className="container-main max-w-4xl space-y-8">
            <div className="rounded-2xl border border-[var(--color-border-subtle)] bg-white p-6 sm:p-8">
              <h2 className="text-xl font-bold text-[var(--color-primary)]">
                1. 導入前の課題
              </h2>
              <p className="mt-3 text-[15px] leading-[1.9] text-[var(--color-text-muted)]">
                {item.challenge}
              </p>
            </div>

            <div className="rounded-2xl border border-[var(--color-border-subtle)] bg-white p-6 sm:p-8">
              <h2 className="text-xl font-bold text-[var(--color-primary)]">
                2. 実施した施策と進め方
              </h2>
              <ul className="mt-4 space-y-3">
                {item.actions.map((action, idx) => (
                  <li
                    key={action}
                    className="flex items-start gap-3 text-[15px] leading-relaxed text-[var(--color-text-primary)]"
                  >
                    <span className="font-num mt-0.5 shrink-0 text-sm font-bold text-[var(--color-contrast-cta)]">
                      0{idx + 1}
                    </span>
                    <span>{action}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-[var(--color-border-subtle)] bg-white p-6 sm:p-8">
              <h2 className="text-xl font-bold text-[var(--color-primary)]">
                3. 定量・定性成果
              </h2>
              <p className="mt-3 text-[15px] leading-[1.9] text-[var(--color-text-primary)]">
                {item.result_summary}
              </p>
              {item.customer_voice ? (
                <blockquote className="mt-5 rounded-xl border-l-4 border-[var(--color-contrast-cta)] bg-[var(--color-surface-tint)] p-5 text-sm leading-[1.85] text-[var(--color-text-primary)]">
                  <p className="text-xs font-bold text-[var(--color-contrast-cta)]">
                    お客様の声
                  </p>
                  <p className="mt-1.5">「{item.customer_voice}」</p>
                </blockquote>
              ) : null}
            </div>

            {relatedServices.length > 0 || relatedColumns.length > 0 ? (
              <div className="rounded-2xl border border-[var(--color-border-subtle)] bg-white p-6 sm:p-8">
                <h2 className="text-lg font-bold text-[var(--color-primary)]">
                  関連するサービス・コラム
                </h2>
                <div className="mt-4 flex flex-wrap gap-3">
                  {relatedServices.map((service) => (
                    <Link
                      key={service.slug}
                      href={service.url_path}
                      className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border border-[var(--color-primary)]/25 px-4 py-2 text-xs font-bold text-[var(--color-primary)] hover:bg-[var(--color-primary)] hover:text-white"
                    >
                      <span>{service.name}</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  ))}
                </div>
                {relatedColumns.length > 0 ? (
                  <ul className="mt-5 space-y-2 border-t border-[var(--color-border-subtle)] pt-4">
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
                ) : null}
              </div>
            ) : null}

            {otherCases.length > 0 ? (
              <div>
                <h2 className="text-xl font-bold text-[var(--color-primary)]">
                  その他の導入事例
                </h2>
                <div className="mt-4 grid gap-4 md:grid-cols-2">
                  {otherCases.map((other) => (
                    <Link
                      key={other.slug}
                      href={`/case/${other.slug}/`}
                      className="rounded-2xl border border-[var(--color-border-subtle)] bg-white p-5 transition-colors hover:border-[var(--color-primary)]/40"
                    >
                      <span className="text-xs font-bold text-[var(--color-contrast-cta)]">
                        {other.industry}
                      </span>
                      <p className="mt-1.5 text-sm font-bold text-[var(--color-primary)]">
                        {other.title}
                      </p>
                    </Link>
                  ))}
                </div>
              </div>
            ) : null}
          </div>
        </section>

        <CtaBand />
      </SiteShell>
    );
  }

  // Detail Page (Service Model — honest zero-case representation)
  const model = getServiceModelBySlug(targetSlug);
  if (!model) {
    notFound();
  }

  const relatedServices = (model.related_service_slugs ?? [])
    .map((s) => getServiceBySlug(s))
    .filter((s): s is NonNullable<typeof s> => Boolean(s));
  const otherModels = serviceModels.filter((m) => m.slug !== model.slug);

  const breadcrumbs = [
    { name: "ホーム", path: "/" },
    { name: "支援モデル・対応業務例", path: "/case/" },
    { name: model.title, path: `/case/${model.slug}/` },
  ] as const;

  const jsonLd = [organizationJsonLd(), breadcrumbJsonLd(breadcrumbs)];

  return (
    <SiteShell jsonLd={jsonLd}>
      <Breadcrumbs entries={breadcrumbs} />

      <section className="bg-[var(--color-surface-light)] py-12 md:py-16">
        <div className="container-main max-w-4xl">
          <span className="inline-block rounded-full bg-[var(--color-surface-tint)] px-3.5 py-1 text-xs font-bold text-[var(--color-primary)]">
            支援モデル・対応業務例｜{model.category}
          </span>
          <h1 className="mt-4 text-2xl font-bold leading-snug tracking-tight text-[var(--color-primary)] sm:text-4xl">
            {model.seo_meta.h1}
          </h1>

          <dl className="mt-8 grid gap-4 rounded-2xl border border-[var(--color-border-subtle)] bg-[var(--color-surface-tint)] p-6 sm:grid-cols-2">
            <div>
              <dt className="text-xs font-bold text-[var(--color-text-muted)]">
                想定する対象シーン
              </dt>
              <dd className="mt-1 text-sm font-semibold text-[var(--color-text-primary)]">
                {model.target_scene}
              </dd>
            </div>
            <div>
              <dt className="text-xs font-bold text-[var(--color-contrast-cta)]">
                想定する支援スコープ
              </dt>
              <dd className="mt-1 text-sm font-bold text-[var(--color-primary)]">
                {model.expected_scope}
              </dd>
            </div>
          </dl>
        </div>
      </section>

      <section className="section-pad bg-[var(--color-surface-tint)]">
        <div className="container-main max-w-4xl space-y-8">
          <div className="rounded-2xl border border-[var(--color-border-subtle)] bg-white p-6 sm:p-8">
            <h2 className="text-xl font-bold text-[var(--color-primary)]">
              1. よくある現場の課題
            </h2>
            <p className="mt-3 text-[15px] leading-[1.9] text-[var(--color-text-muted)]">
              {model.typical_challenge}
            </p>
          </div>

          <div className="rounded-2xl border border-[var(--color-border-subtle)] bg-white p-6 sm:p-8">
            <h2 className="text-xl font-bold text-[var(--color-primary)]">
              2. 想定する実装・伴走ステップ
            </h2>
            <ul className="mt-4 space-y-3">
              {model.workflow_steps.map((step, idx) => (
                <li
                  key={step}
                  className="flex items-start gap-3 text-[15px] leading-relaxed text-[var(--color-text-primary)]"
                >
                  <span className="font-num mt-0.5 shrink-0 text-sm font-bold text-[var(--color-contrast-cta)]">
                    0{idx + 1}
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-[var(--color-border-subtle)] bg-white p-6 sm:p-8">
            <h2 className="text-xl font-bold text-[var(--color-primary)]">
              3. 主な納品物・残る仕組み
            </h2>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {model.deliverables.map((deliv) => (
                <li
                  key={deliv}
                  className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--color-text-primary)]"
                >
                  <Check
                    className="mt-1 h-4 w-4 shrink-0 text-[var(--color-accent)]"
                    aria-hidden="true"
                  />
                  <span>{deliv}</span>
                </li>
              ))}
            </ul>
            <p className="mt-5 border-t border-[var(--color-border-subtle)] pt-4 text-xs leading-relaxed text-[var(--color-text-muted)]">
              ※本ページは特定企業の導入実績ではなく、標準的な対象業務に対する支援モデルの構成例です。実際の期間・範囲・確認指標は初回相談にて貴社の業務実態に合わせて設計します。
            </p>
          </div>

          {relatedServices.length > 0 ? (
            <div className="rounded-2xl border border-[var(--color-border-subtle)] bg-white p-6 sm:p-8">
              <h2 className="text-lg font-bold text-[var(--color-primary)]">
                対応するサービスプラン
              </h2>
              <div className="mt-4 flex flex-wrap gap-3">
                {relatedServices.map((service) => (
                  <Link
                    key={service.slug}
                    href={service.url_path}
                    className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border border-[var(--color-primary)]/25 px-4 py-2 text-xs font-bold text-[var(--color-primary)] hover:bg-[var(--color-primary)] hover:text-white"
                  >
                    <span>{service.name}</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                ))}
              </div>
            </div>
          ) : null}

          {otherModels.length > 0 ? (
            <div>
              <h2 className="text-xl font-bold text-[var(--color-primary)]">
                その他の支援モデル・対応業務例
              </h2>
              <div className="mt-4 grid gap-4 md:grid-cols-2">
                {otherModels.map((other) => (
                  <Link
                    key={other.slug}
                    href={`/case/${other.slug}/`}
                    className="rounded-2xl border border-[var(--color-border-subtle)] bg-white p-5 transition-colors hover:border-[var(--color-primary)]/40"
                  >
                    <span className="text-xs font-bold text-[var(--color-contrast-cta)]">
                      {other.category}
                    </span>
                    <p className="mt-1.5 text-sm font-bold text-[var(--color-primary)]">
                      {other.title}
                    </p>
                  </Link>
                ))}
              </div>
            </div>
          ) : null}
        </div>
      </section>

      <CtaBand />
    </SiteShell>
  );
}
