"use client";

import Link from "next/link";
import { CheckCircle2, FileText } from "lucide-react";
import { useState, type FormEvent } from "react";
import { submitFormPayload } from "@/lib/form-submit";

interface ColumnSidebarFormProps {
  readonly articleTitle: string;
  readonly documentUrl: string;
  readonly documentEnabled?: boolean;
  readonly pricingSummary: string;
}

export function ColumnSidebarForm({
  articleTitle,
  documentUrl,
  documentEnabled = true,
  pricingSummary,
}: ColumnSidebarFormProps) {
  const [company, setCompany] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [topic, setTopic] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitMode, setSubmitMode] = useState<"demo" | "production">("demo");
  const [submitted, setSubmitted] = useState(false);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!company.trim() || !name.trim() || !email.trim()) {
      setError("貴社名・お名前・メールアドレスを入力してください。");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError("有効なメールアドレス形式で入力してください。");
      return;
    }
    setError("");
    setSubmitting(true);

    const res = await submitFormPayload("sidebar", {
      source_article: articleTitle,
      company: company.trim(),
      name: name.trim(),
      email: email.trim(),
      message: topic.trim(),
      topic: topic.trim(),
      website_honeypot: honeypot,
    });

    setSubmitting(false);
    if (!res.ok) {
      setError(res.errorMessage ?? "送信に失敗しました。時間をおいて再度お試しください。");
      return;
    }

    setSubmitMode(res.mode);
    setSubmitted(true);
  }

  return (
    <div className="space-y-5 lg:sticky lg:top-24">
      <div className="rounded-2xl border border-[var(--color-border-subtle)] bg-white p-6 shadow-[0_6px_24px_rgba(19,41,75,0.05)]">
        <p className="text-xs font-bold text-[var(--color-contrast-cta)]">
          30分無料・1営業日以内にご返信
        </p>
        <h2 className="mt-1.5 text-lg font-bold leading-snug text-[var(--color-primary)]">
          自社の業務に合わせた進め方を相談する
        </h2>

        {submitted ? (
          <div className="mt-4 rounded-xl bg-[var(--color-surface-tint)] p-4">
            <div className="flex items-center gap-2 text-sm font-bold text-[var(--color-primary)]">
              <CheckCircle2
                className="h-5 w-5 shrink-0 text-[var(--color-contrast-cta)]"
                aria-hidden="true"
              />
              <span>
                {submitMode === "production"
                  ? "ご相談を受け付けました"
                  : "入力内容を確認しました"}
              </span>
            </div>
            <p className="mt-2 text-xs leading-relaxed text-[var(--color-text-muted)]">
              {submitMode === "production"
                ? "ご連絡ありがとうございます。担当より1営業日以内に折り返しご連絡いたします。"
                : "現在確認モードのため外部送信は行われません。ご入力ありがとうございます。"}
            </p>
            <button
              type="button"
              onClick={() => {
                setSubmitted(false);
                setCompany("");
                setName("");
                setEmail("");
                setTopic("");
              }}
              className="mt-3 text-xs font-semibold text-[var(--color-accent)] underline underline-offset-4"
            >
              入力画面に戻る
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="mt-4 space-y-3">
            <input type="hidden" name="source_article" value={articleTitle} />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -left-[9999px] h-px w-px overflow-hidden opacity-0"
            >
              <label htmlFor="sidebar-website-hp">Website</label>
              <input
                id="sidebar-website-hp"
                name="website_honeypot"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={honeypot}
                onChange={(e) => setHoneypot(e.target.value)}
              />
            </div>
            <div>
              <label
                htmlFor="sidebar-company"
                className="block text-xs font-semibold text-[var(--color-primary)]"
              >
                貴社名 <span className="text-[var(--color-contrast-cta)]">*</span>
              </label>
              <input
                id="sidebar-company"
                type="text"
                required
                autoComplete="organization"
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                placeholder="株式会社〇〇"
                className="mt-1 w-full rounded-lg border border-[var(--color-border-subtle)] bg-[var(--color-surface-tint)]/50 px-3 py-2 text-sm text-[var(--color-text-primary)] focus:border-[var(--color-primary)] focus:bg-white"
              />
            </div>

            <div>
              <label
                htmlFor="sidebar-name"
                className="block text-xs font-semibold text-[var(--color-primary)]"
              >
                お名前 <span className="text-[var(--color-contrast-cta)]">*</span>
              </label>
              <input
                id="sidebar-name"
                type="text"
                required
                autoComplete="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="山田 太郎"
                className="mt-1 w-full rounded-lg border border-[var(--color-border-subtle)] bg-[var(--color-surface-tint)]/50 px-3 py-2 text-sm text-[var(--color-text-primary)] focus:border-[var(--color-primary)] focus:bg-white"
              />
            </div>

            <div>
              <label
                htmlFor="sidebar-email"
                className="block text-xs font-semibold text-[var(--color-primary)]"
              >
                メールアドレス{" "}
                <span className="text-[var(--color-contrast-cta)]">*</span>
              </label>
              <input
                id="sidebar-email"
                type="email"
                required
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="info@example.jp"
                className="mt-1 w-full rounded-lg border border-[var(--color-border-subtle)] bg-[var(--color-surface-tint)]/50 px-3 py-2 text-sm text-[var(--color-text-primary)] focus:border-[var(--color-primary)] focus:bg-white"
              />
            </div>

            <div>
              <label
                htmlFor="sidebar-topic"
                className="block text-xs font-semibold text-[var(--color-primary)]"
              >
                気になっている業務（任意）
              </label>
              <textarea
                id="sidebar-topic"
                rows={2}
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                placeholder="例）対象業務の進め方や費用感を相談したい"
                className="mt-1 w-full rounded-lg border border-[var(--color-border-subtle)] bg-[var(--color-surface-tint)]/50 px-3 py-2 text-sm text-[var(--color-text-primary)] focus:border-[var(--color-primary)] focus:bg-white"
              />
            </div>

            {error ? (
              <p role="alert" className="text-xs font-medium text-[#B91C1C]">
                {error}
              </p>
            ) : null}

            <button
              type="submit"
              disabled={submitting}
              className="btn-cta-primary w-full text-sm disabled:cursor-not-allowed disabled:opacity-60"
            >
              {submitting ? "送信中..." : "無料相談を申し込む"}
            </button>
          </form>
        )}
      </div>

      {documentEnabled ? (
        <div className="rounded-2xl bg-[var(--color-surface-dark)] p-6 text-white">
          <p className="text-xs font-semibold text-[#FDBA74]">社内検討用ガイド</p>
          <p className="mt-1.5 text-base font-bold leading-snug">
            支援範囲・市場比較・標準料金を1冊で確認
          </p>
          <p className="mt-2 text-xs leading-relaxed text-white/80">
            {pricingSummary}
          </p>
          <Link
            href={documentUrl}
            className="btn-cta-secondary-dark mt-4 w-full text-xs"
          >
            <FileText className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>サービス資料を見る</span>
          </Link>
        </div>
      ) : null}
    </div>
  );
}
