import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { CtaBand } from "@/components/cta-band";
import { PricingCard } from "@/components/pricing-card";
import { SiteShell } from "@/components/site-shell";
import { breadcrumbJsonLd, organizationJsonLd } from "@/lib/json-ld";
import { buildPageMetadata } from "@/lib/metadata";
import { assetUrl, getSiteSpec } from "@/lib/site-spec";

export function generateMetadata() {
  const spec = getSiteSpec();
  return buildPageMetadata(spec.pages_meta.company, "/company/");
}

export default function CompanyPage() {
  const spec = getSiteSpec();
  const cp = spec.company_profile;
  const rep = cp.representative;
  const hasRepPhoto = Boolean(rep.photo_asset && rep.photo_asset.trim());
  const isMonoPortrait = rep.photo_treatment === "editorial_mono";

  const breadcrumbs = [
    { name: "ホーム", path: "/" },
    { name: "会社概要", path: "/company/" },
  ] as const;

  const jsonLd = [organizationJsonLd(), breadcrumbJsonLd(breadcrumbs)];

  return (
    <SiteShell jsonLd={jsonLd}>
      <Breadcrumbs entries={breadcrumbs} />

      <section className="bg-[var(--color-surface-light)] py-12 md:py-20">
        <div className="container-main max-w-4xl">
          <div className="brand-accent-rule mb-5 w-12" />
          <h1 className="text-3xl font-bold tracking-tight text-[var(--color-primary)] md:text-4xl">
            {spec.pages_meta.company.h1}
          </h1>
          <div className="mt-6 space-y-4 text-[15px] leading-[1.9] text-[var(--color-text-primary)]/90 md:text-base">
            {cp.about_section.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <Link
              href={spec.forms.customer_contact.url}
              className="btn-cta-primary w-full sm:w-auto"
            >
              <span>無料相談・お問い合わせ</span>
              <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </Link>
            <Link href="/reason/" className="btn-cta-secondary w-full sm:w-auto">
              選ばれる理由・市場比較を見る
            </Link>
          </div>
        </div>
      </section>

      <section className="section-pad bg-[var(--color-surface-tint)]">
        <div className="container-main space-y-8">
          <div className="grid items-center gap-8 rounded-2xl border border-[var(--color-border-subtle)] bg-white p-6 sm:p-10 lg:grid-cols-12">
            {hasRepPhoto && rep.photo_asset ? (
              <div className="lg:col-span-3">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={assetUrl(rep.photo_asset)}
                  alt={`${rep.title} ${rep.name}`}
                  width={220}
                  height={220}
                  className={`h-44 w-44 rounded-2xl object-cover object-top ${
                    isMonoPortrait ? "grayscale contrast-[1.06]" : ""
                  }`}
                />
              </div>
            ) : null}
            <div className={hasRepPhoto ? "lg:col-span-9" : "lg:col-span-12"}>
              <p className="text-xs font-bold text-[var(--color-contrast-cta)]">
                代表プロフィール
              </p>
              <h2 className="mt-1.5 text-2xl font-bold text-[var(--color-primary)]">
                {rep.title} {rep.name}
              </h2>
              {rep.english_name ? (
                <p className="font-num text-xs text-[var(--color-text-muted)]">
                  {rep.english_name}
                </p>
              ) : null}
              <p className="mt-4 text-[15px] leading-[1.9] text-[var(--color-text-primary)]/90">
                {rep.message_summary}
              </p>
            </div>
          </div>

          {rep.career && rep.career.length > 0 ? (
            <div className="rounded-2xl border border-[var(--color-border-subtle)] bg-white p-6 sm:p-8">
              <h2 className="text-lg font-bold text-[var(--color-primary)]">代表経歴</h2>
              <dl className="mt-4 divide-y divide-[var(--color-border-subtle)]">
                {rep.career.map((item) => (
                  <div
                    key={item.period}
                    className="grid gap-1.5 py-4 sm:grid-cols-12 sm:gap-6"
                  >
                    <dt className="font-num text-sm font-bold text-[var(--color-contrast-cta)] sm:col-span-3">
                      {item.period}
                    </dt>
                    <dd className="sm:col-span-9">
                      <p className="text-sm font-bold text-[var(--color-primary)]">
                        {item.organization}
                        <span className="ml-2 font-normal text-[var(--color-text-muted)]">
                          {item.role}
                        </span>
                      </p>
                      <p className="mt-1 text-sm leading-relaxed text-[var(--color-text-muted)]">
                        {item.summary}
                      </p>
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          ) : null}
        </div>
      </section>

      <section className="section-pad bg-[var(--color-surface-light)]">
        <div className="container-main space-y-12">
          <div>
            <div className="brand-accent-rule mb-4 w-12" />
            <h2 className="text-2xl font-bold tracking-tight text-[var(--color-primary)]">
              大切にしている支援姿勢
            </h2>
            <div className="mt-6 grid gap-5 md:grid-cols-3">
              {cp.values.map((val) => (
                <div
                  key={val.number}
                  className="rounded-2xl border border-[var(--color-border-subtle)] bg-[var(--color-surface-tint)]/60 p-6"
                >
                  <span className="font-num text-2xl font-bold text-[var(--color-contrast-cta)]">
                    {val.number}
                  </span>
                  <h3 className="mt-2.5 text-lg font-bold text-[var(--color-primary)]">
                    {val.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--color-text-muted)]">
                    {val.body}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <PricingCard />
        </div>
      </section>

      <section className="section-pad bg-[var(--color-surface-tint)]">
        <div className="container-main">
          <h2 className="text-2xl font-bold tracking-tight text-[var(--color-primary)]">
            法人基本情報
          </h2>
          <div className="mt-6 rounded-2xl border border-[var(--color-border-subtle)] bg-white p-6 sm:p-8">
            <dl className="divide-y divide-[var(--color-border-subtle)] text-sm">
              <div className="grid gap-2 py-4 sm:grid-cols-4">
                <dt className="font-bold text-[var(--color-primary)]">会社名</dt>
                <dd className="text-[var(--color-text-muted)] sm:col-span-3">
                  {cp.legal_name}（{cp.brand_name}）
                </dd>
              </div>
              <div className="grid gap-2 py-4 sm:grid-cols-4">
                <dt className="font-bold text-[var(--color-primary)]">代表者</dt>
                <dd className="text-[var(--color-text-muted)] sm:col-span-3">
                  {rep.title} {rep.name}
                </dd>
              </div>
              <div className="grid gap-2 py-4 sm:grid-cols-4">
                <dt className="font-bold text-[var(--color-primary)]">設立</dt>
                <dd className="text-[var(--color-text-muted)] sm:col-span-3">
                  {cp.established}
                </dd>
              </div>
              <div className="grid gap-2 py-4 sm:grid-cols-4">
                <dt className="font-bold text-[var(--color-primary)]">所在地</dt>
                <dd className="text-[var(--color-text-muted)] sm:col-span-3">
                  〒{cp.headquarters.postal_code} {cp.headquarters.address_display}
                  {cp.headquarters.access_note ? (
                    <>
                      <br />
                      <span className="text-xs">{cp.headquarters.access_note}</span>
                    </>
                  ) : null}
                </dd>
              </div>
              <div className="grid gap-2 py-4 sm:grid-cols-4">
                <dt className="font-bold text-[var(--color-primary)]">事業内容</dt>
                <dd className="space-y-1.5 sm:col-span-3">
                  {spec.services.map((service) => (
                    <div key={service.slug}>
                      <Link href={service.url_path} className="inline-text-link">
                        {service.name}
                      </Link>
                    </div>
                  ))}
                </dd>
              </div>
              <div className="grid gap-2 py-4 sm:grid-cols-4">
                <dt className="font-bold text-[var(--color-primary)]">お問い合わせ窓口</dt>
                <dd className="flex flex-wrap gap-x-5 gap-y-1.5 sm:col-span-3">
                  <Link href={spec.forms.customer_contact.url} className="inline-text-link">
                    サービス導入の無料相談（お客様専用）
                  </Link>
                  <Link href={spec.forms.sales_partnership.url} className="inline-text-link">
                    営業・協業・取材のご連絡（専用フォーム）
                  </Link>
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      <CtaBand />
    </SiteShell>
  );
}
