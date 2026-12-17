"use client";

import Link from "next/link";
import { CheckCircle2, FileText } from "lucide-react";
import { useState, type FormEvent } from "react";

interface ColumnSidebarFormProps {
  readonly articleTitle: string;
  readonly documentUrl: string;
}

export function ColumnSidebarForm({
  articleTitle,
  documentUrl,
}: ColumnSidebarFormProps) {
  const [company, setCompany] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [topic, setTopic] = useState("");
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!company.trim() || !name.trim() || !email.trim()) {
      setError("会社名・お名前・メールアドレスを入力してください。");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError("有効なメールアドレスを入力してください。");
      return;
    }
    setError("");
    setSubmitted(true);
  }

  return (
    <div className="space-y-5 lg:sticky lg:top-24">
      <div className="rounded-2xl border border-[#121213]/15 bg-white p-6 shadow-[0_6px_24px_rgba(18,18,19,0.05)]">
        <p className="text-xs font-bold text-[var(--color-contrast-cta)]">
          30分無料・1営業日以内にご返信
        </p>
        <h2 className="mt-1.5 text-lg font-bold leading-snug text-[#121213]">
          自社の業務に合わせた進め方を相談する
        </h2>

        {submitted ? (
          <div className="mt-4 rounded-xl bg-[var(--color-surface-tint)] p-4">
            <div className="flex items-center gap-2 text-sm font-bold text-[#121213]">
              <CheckCircle2
                className="h-5 w-5 shrink-0 text-[var(--color-contrast-cta)]"
                aria-hidden="true"
              />
              <span>入力内容を確認しました</span>
            </div>
            <p className="mt-2 text-xs leading-relaxed text-[var(--color-text-muted)]">
              現在プレビュー確認モードのため外部への実送信は行われません。ご入力ありがとうございます。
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
              className="mt-3 text-xs font-semibold text-[#0d7596] underline underline-offset-4"
            >
              入力画面に戻る
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="mt-4 space-y-3">
            <input type="hidden" name="source_article" value={articleTitle} />
            <div>
              <label
                htmlFor="sidebar-company"
                className="block text-xs font-semibold text-[#121213]"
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
                className="mt-1 w-full rounded-lg border border-[var(--color-border-subtle)] bg-[var(--color-surface-tint)]/50 px-3 py-2 text-sm text-[#121213] focus:border-[#121213] focus:bg-white"
              />
            </div>

            <div>
              <label
                htmlFor="sidebar-name"
                className="block text-xs font-semibold text-[#121213]"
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
                className="mt-1 w-full rounded-lg border border-[var(--color-border-subtle)] bg-[var(--color-surface-tint)]/50 px-3 py-2 text-sm text-[#121213] focus:border-[#121213] focus:bg-white"
              />
            </div>

            <div>
              <label
                htmlFor="sidebar-email"
                className="block text-xs font-semibold text-[#121213]"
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
                placeholder="name@company.co.jp"
                className="mt-1 w-full rounded-lg border border-[var(--color-border-subtle)] bg-[var(--color-surface-tint)]/50 px-3 py-2 text-sm text-[#121213] focus:border-[#121213] focus:bg-white"
              />
            </div>

            <div>
              <label
                htmlFor="sidebar-topic"
                className="block text-xs font-semibold text-[#121213]"
              >
                気になっている業務（任意）
              </label>
              <textarea
                id="sidebar-topic"
                rows={2}
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                placeholder="例）営業提案書作成のAI実装を相談したい"
                className="mt-1 w-full rounded-lg border border-[var(--color-border-subtle)] bg-[var(--color-surface-tint)]/50 px-3 py-2 text-sm text-[#121213] focus:border-[#121213] focus:bg-white"
              />
            </div>

            {error ? (
              <p role="alert" className="text-xs font-medium text-[#C53030]">
                {error}
              </p>
            ) : null}

            <button type="submit" className="btn-cta-primary w-full text-sm">
              無料相談を申し込む
            </button>
          </form>
        )}
      </div>

      <div className="rounded-2xl bg-[#121213] p-6 text-white">
        <p className="text-xs font-semibold text-[var(--color-brand-coral)]">
          社内検討用ガイド
        </p>
        <p className="mt-1.5 text-base font-bold leading-snug">
          支援範囲・他社比較・標準料金を1冊で確認
        </p>
        <p className="mt-2 text-xs leading-relaxed text-white/75">
          入力4項目で、AI業務実装スタンダード（月額165,000円税込・基本6か月）の案内資料をご覧いただけます。
        </p>
        <Link
          href={documentUrl}
          className="btn-cta-secondary-dark mt-4 w-full text-xs"
        >
          <FileText className="h-4 w-4" aria-hidden="true" />
          <span>サービス資料を見る</span>
        </Link>
      </div>
    </div>
  );
}
