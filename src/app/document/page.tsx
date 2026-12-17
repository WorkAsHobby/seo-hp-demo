import { Check } from "lucide-react";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { DocumentDownloadForm } from "@/components/document-download-form";
import { SiteShell } from "@/components/site-shell";
import { breadcrumbJsonLd, organizationJsonLd } from "@/lib/json-ld";
import { buildPageMetadata } from "@/lib/metadata";
import { assetUrl, getSiteSpec } from "@/lib/site-spec";

export function generateMetadata() {
  const spec = getSiteSpec();
  return buildPageMetadata(spec.pages_meta.document, "/document/");
}

export default function DocumentPage() {
  const spec = getSiteSpec();
  const doc = spec.forms.document_download.items[0];
  const breadcrumbs = [
    { name: "ホーム", path: "/" },
    { name: "サービス紹介資料", path: "/document/" },
  ] as const;

  const jsonLd = [organizationJsonLd(), breadcrumbJsonLd(breadcrumbs)];

  return (
    <SiteShell jsonLd={jsonLd}>
      <Breadcrumbs entries={breadcrumbs} />

      <section className="bg-[var(--color-surface-tint)] py-12 md:py-20">
        <div className="container-main grid items-start gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <span className="inline-block rounded-full bg-[#121213] px-3.5 py-1 text-xs font-bold text-white">
              無料ガイド資料
            </span>
            <h1 className="mt-4 text-2xl font-bold leading-snug tracking-tight text-[#121213] sm:text-4xl">
              {doc.title}
            </h1>
            <p className="mt-4 text-[15px] leading-[1.85] text-[var(--color-text-muted)]">
              {doc.summary}
            </p>

            {/* Visual Cover Preview */}
            <div className="mt-7 overflow-hidden rounded-2xl border border-[#121213]/15 bg-[#121213] text-white shadow-[0_14px_36px_rgba(18,18,19,0.12)]">
              <div className="grid items-center sm:grid-cols-12">
                <div className="p-6 sm:col-span-7 sm:p-8">
                  <p className="font-num text-xs font-semibold tracking-wider text-[var(--color-brand-coral)]">
                    WORKASHOBBY SERVICE GUIDE
                  </p>
                  <p className="mt-2 text-base font-bold leading-snug text-white sm:text-lg" style={{ wordBreak: "auto-phrase" }}>
                    AIを、現場で毎日回る事業の仕組みへ。
                  </p>
                  <p className="mt-3 text-xs leading-relaxed text-white/70">
                    対象：{doc.target_industry}／1業務実装スタンダード（月額165,000円税込・基本6か月）の案内資料
                  </p>
                </div>
                <div className="sm:col-span-5">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={assetUrl("/images/wah/ai-context-hero.webp")}
                    alt="サービス紹介資料の表紙イメージ"
                    width={480}
                    height={360}
                    className="h-44 w-full object-cover sm:h-full"
                  />
                </div>
              </div>
            </div>

            <div className="mt-7 rounded-2xl border border-[var(--color-border-subtle)] bg-white p-6">
              <h2 className="text-base font-bold text-[#121213]">
                この資料で分かること（収録目次）
              </h2>
              <ul className="mt-4 space-y-2.5">
                {doc.toc.map((chapter) => (
                  <li
                    key={chapter}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-[#121213]"
                  >
                    <Check
                      className="mt-1 h-4 w-4 shrink-0 text-[var(--color-contrast-cta)]"
                      aria-hidden="true"
                    />
                    <span>{chapter}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="lg:col-span-5">
            <DocumentDownloadForm documentTitle={doc.title} />
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
