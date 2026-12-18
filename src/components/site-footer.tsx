import Link from "next/link";
import { getPublishedColumns } from "@/lib/columns";
import { getSiteSpec } from "@/lib/site-spec";

interface SiteFooterProps {
  readonly minimal?: boolean;
}

export function SiteFooter({ minimal = false }: SiteFooterProps) {
  const spec = getSiteSpec();
  const cp = spec.company_profile;
  const hasCases = spec.cases.length > 0;
  const hasModels = (spec.service_models ?? []).length > 0;
  const hasArticles = getPublishedColumns().length > 0;

  if (minimal) {
    return (
      <footer className="bg-[var(--color-surface-dark)] py-8 text-white/80">
        <div className="container-main flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <div className="text-xs leading-relaxed text-white/75">
            <p className="font-semibold text-white">{cp.legal_name}</p>
            <p>
              〒{cp.headquarters.postal_code} {cp.headquarters.address_display}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-5 text-xs">
            <Link
              href="/privacy/"
              className="text-white/80 transition-colors hover:text-white"
            >
              プライバシーポリシー
            </Link>
            <Link
              href="/legal/"
              className="text-white/80 transition-colors hover:text-white"
            >
              特定商取引法に基づく表記
            </Link>
            <Link
              href={spec.forms.sales_partnership.url}
              className="text-white/65 transition-colors hover:text-white"
            >
              営業・協業のご連絡
            </Link>
          </div>
        </div>
      </footer>
    );
  }

  return (
    <footer className="bg-[var(--color-surface-dark)] text-white">
      <div className="brand-accent-rule w-full" />
      <div className="container-main py-16 md:py-20">
        <div className="grid gap-10 border-b border-white/15 pb-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="text-xl font-bold tracking-tight text-white">
              {cp.brand_name}
            </p>
            <p className="mt-1 text-xs text-white/70">
              {spec.header.logo_top_tagline}
            </p>
            <h2 className="mt-6 text-sm font-bold text-white">
              {cp.footer_aio_summary.heading}
            </h2>
            <p className="mt-2.5 text-[13px] leading-[1.9] text-white/80">
              {cp.footer_aio_summary.body}
            </p>
            <p className="mt-4 text-xs text-white/65">
              〒{cp.headquarters.postal_code} {cp.headquarters.address_display}
            </p>
          </div>

          <div className="grid gap-8 sm:grid-cols-3 lg:col-span-7 lg:pl-8">
            <div>
              <h3 className="text-xs font-bold tracking-wider text-[#FDBA74]">
                サービス
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-white/85">
                <li>
                  <Link href="/service/" className="transition-colors hover:text-white">
                    サービス一覧・標準料金
                  </Link>
                </li>
                {spec.services.map((service) => (
                  <li key={service.slug}>
                    <Link
                      href={service.url_path}
                      className="transition-colors hover:text-white"
                    >
                      {service.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-bold tracking-wider text-[#FDBA74]">
                {hasCases ? "特徴・事例・知見" : "特徴・支援モデル"}
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-white/85">
                {spec.industry_lps.map((lp) => (
                  <li key={lp.slug}>
                    <Link
                      href={lp.url_path}
                      className="transition-colors hover:text-white"
                    >
                      {lp.industry_name}
                    </Link>
                  </li>
                ))}
                {spec.area_lps.map((lp) => (
                  <li key={lp.slug}>
                    <Link
                      href={lp.url_path}
                      className="transition-colors hover:text-white"
                    >
                      {lp.area_name}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link href="/reason/" className="transition-colors hover:text-white">
                    選ばれる理由・市場比較
                  </Link>
                </li>
                {hasCases || hasModels ? (
                  <li>
                    <Link href="/case/" className="transition-colors hover:text-white">
                      {hasCases ? "導入事例一覧" : "支援モデル・対応業務例"}
                    </Link>
                  </li>
                ) : null}
                {hasArticles ? (
                  <li>
                    <Link href="/column/" className="transition-colors hover:text-white">
                      実務コラム
                    </Link>
                  </li>
                ) : null}
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-bold tracking-wider text-[#FDBA74]">
                企業情報・窓口
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-white/85">
                <li>
                  <Link href="/company/" className="transition-colors hover:text-white">
                    会社概要・代表プロフィール
                  </Link>
                </li>
                {spec.forms.document_download.enabled ? (
                  <li>
                    <Link
                      href={spec.forms.document_download.url}
                      className="transition-colors hover:text-white"
                    >
                      サービス紹介資料
                    </Link>
                  </li>
                ) : null}
                <li>
                  <Link
                    href={spec.forms.customer_contact.url}
                    className="transition-colors hover:text-white"
                  >
                    無料相談・お問い合わせ
                  </Link>
                </li>
                <li>
                  <Link href="/privacy/" className="transition-colors hover:text-white">
                    プライバシーポリシー
                  </Link>
                </li>
                <li>
                  <Link href="/legal/" className="transition-colors hover:text-white">
                    特定商取引法に基づく表記
                  </Link>
                </li>
                <li>
                  <Link href="/legal/terms/" className="transition-colors hover:text-white">
                    利用規約
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-4 text-xs text-white/65 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} {cp.legal_name}. All rights reserved.</p>
          <Link
            href={spec.forms.sales_partnership.url}
            className="text-white/70 underline underline-offset-4 transition-colors hover:text-white"
          >
            営業・協業・取材のご連絡（専用フォーム）
          </Link>
        </div>
      </div>
    </footer>
  );
}
