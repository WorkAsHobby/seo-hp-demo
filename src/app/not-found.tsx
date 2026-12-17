import Link from "next/link";
import { ArrowRight, Home } from "lucide-react";
import { SiteShell } from "@/components/site-shell";
import { getSiteSpec } from "@/lib/site-spec";

export default function NotFoundPage() {
  const spec = getSiteSpec();

  return (
    <SiteShell>
      <section className="section-pad bg-[var(--color-surface-light)]">
        <div className="container-main max-w-2xl text-center">
          <p className="font-num text-sm font-bold tracking-[0.18em] text-[var(--color-contrast-cta)]">
            404 NOT FOUND
          </p>
          <h1 className="mt-3 text-2xl font-bold tracking-tight text-[var(--color-primary)] sm:text-4xl">
            お探しのページが見つかりませんでした
          </h1>
          <p className="mt-4 text-sm leading-[1.9] text-[var(--color-text-muted)] sm:text-base">
            URLが変更されたか、削除された可能性があります。お手数ですがトップページまたはお問い合わせ窓口より目的の情報をお探しください。
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Link href="/" className="btn-cta-primary w-full sm:w-auto">
              <Home className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>トップページへ戻る</span>
            </Link>
            <Link
              href={spec.forms.customer_contact.url}
              className="btn-cta-secondary w-full sm:w-auto"
            >
              <span>無料相談・お問い合わせ</span>
              <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
