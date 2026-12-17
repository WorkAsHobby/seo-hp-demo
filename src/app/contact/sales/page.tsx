import Link from "next/link";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { SalesContactForm } from "@/components/sales-contact-form";
import { SiteShell } from "@/components/site-shell";
import { breadcrumbJsonLd, organizationJsonLd } from "@/lib/json-ld";
import { buildPageMetadata } from "@/lib/metadata";
import { sha256Hex } from "@/lib/sha256";
import { getSiteSpec, type HashedQuizQuestion } from "@/lib/site-spec";

export function generateMetadata() {
  const spec = getSiteSpec();
  return buildPageMetadata(spec.pages_meta.contact_sales, "/contact/sales/");
}

export default function SalesContactPage() {
  const spec = getSiteSpec();
  const salesCfg = spec.forms.sales_partnership;

  // Convert correct_answer into salted SHA-256 on the server so plaintext never enters HTML/JS/RSC payload
  const hashedQuizQuestions: readonly HashedQuizQuestion[] =
    salesCfg.quiz_questions.map((q) => {
      const salt = `quiz-v32-${q.id}`;
      return {
        id: q.id,
        question: q.question,
        options: q.options,
        salt,
        correct_answer_sha256: sha256Hex(`${salt}:${q.correct_answer}`),
        verification_hint: q.verification_hint,
      };
    });

  const breadcrumbs = [
    { name: "ホーム", path: "/" },
    { name: "営業・協業・取材のご連絡", path: "/contact/sales/" },
  ] as const;

  const jsonLd = [organizationJsonLd(), breadcrumbJsonLd(breadcrumbs)];

  return (
    <SiteShell jsonLd={jsonLd}>
      <Breadcrumbs entries={breadcrumbs} />

      <section className="bg-[var(--color-surface-tint)] py-12 md:py-16">
        <div className="container-main max-w-3xl">
          <span className="inline-block rounded-full bg-[var(--color-primary)] px-3 py-1 text-xs font-bold text-white">
            パートナー・メディア・法人提案専用窓口
          </span>
          <h1 className="mt-4 text-2xl font-bold tracking-tight text-[var(--color-primary)] md:text-3xl">
            {spec.pages_meta.contact_sales.h1}
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-[var(--color-text-muted)]">
            協業・業務提携、取材依頼、貴社サービスのご提案はこちらの専用フォームよりお送りください。サービス導入をご検討中のお客様は
            <Link href={spec.forms.customer_contact.url} className="inline-text-link mx-1">
              お客様専用無料相談フォーム
            </Link>
            をご利用ください。
          </p>

          <div className="mt-7">
            <SalesContactForm
              acceptedTopics={salesCfg.accepted_topics}
              quizQuestions={hashedQuizQuestions}
            />
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
