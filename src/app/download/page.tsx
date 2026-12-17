import { Check } from "lucide-react";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { DocumentDownloadForm } from "@/components/document-download-form";
import { SiteShell } from "@/components/site-shell";
import { breadcrumbJsonLd, organizationJsonLd } from "@/lib/json-ld";
import { buildPageMetadata } from "@/lib/metadata";
import { assetUrl, getSiteSpec } from "@/lib/site-spec";

export function generateMetadata() {
  const spec = getSiteSpec();
  return buildPageMetadata(spec.pages_meta.download, "/download/");
}

export default function DownloadPage() {
  const spec = getSiteSpec();
  const docCfg = spec.forms.document_download;
  const featured = docCfg.items[0];
  const rawDocUrl = docCfg.document_asset_url?.trim();
  const resolvedDocUrl = rawDocUrl
    ? rawDocUrl.startsWith("http")
      ? rawDocUrl
      : assetUrl(rawDocUrl)
    : undefined;

  const breadcrumbs = [
    { name: "ホーム", path: "/" },
    { name: "サービス紹介資料", path: "/download/" },
  ] as const;

  const jsonLd = [organizationJsonLd(), breadcrumbJsonLd(breadcrumbs)];

  return (
    <SiteShell jsonLd={jsonLd}>
      <Breadcrumbs entries={breadcrumbs} />

      <section className="bg-[var(--color-surface-tint)] py-12 md:py-16">
        <div className="container-main">
          <div className="grid items-start gap-10 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-7">
              <span className="inline-block rounded-full bg-[var(--color-primary)] px-3 py-1 text-xs font-bold text-white">
                社内検討用ガイド資料
              </span>
              <h1 className="text-2xl font-bold leading-snug tracking-tight text-[var(--color-primary)] sm:text-4xl">
                {spec.pages_meta.download.h1}
              </h1>
              <p className="text-[15px] leading-[1.85] text-[var(--color-text-muted)]">
                {docCfg.lead}
              </p>

              {docCfg.items.map((doc) => (
                <div
                  key={doc.slug}
                  className="rounded-2xl border border-[var(--color-border-subtle)] bg-white p-6"
                >
                  <span className="rounded-full bg-[var(--color-surface-tint)] px-2.5 py-0.5 text-xs font-semibold text-[var(--color-primary)]">
                    対象：{doc.target_industry}
                  </span>
                  <h2 className="mt-2.5 text-lg font-bold text-[var(--color-primary)]">
                    {doc.title}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--color-text-muted)]">
                    {doc.summary}
                  </p>
                  <ul className="mt-4 space-y-2 border-t border-[var(--color-border-subtle)] pt-4">
                    {doc.toc.map((line) => (
                      <li
                        key={line}
                        className="flex items-start gap-2 text-xs leading-relaxed text-[var(--color-text-primary)] sm:text-sm"
                      >
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-contrast-cta)]"
                          aria-hidden="true"
                        />
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <div className="lg:col-span-5">
              <DocumentDownloadForm
                documentTitle={featured?.title ?? "サービス紹介資料"}
                documentAssetUrl={resolvedDocUrl}
              />
            </div>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
