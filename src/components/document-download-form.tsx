"use client";

import Link from "next/link";
import { ArrowRight, CheckCircle2, FileText } from "lucide-react";
import { useState, type FormEvent } from "react";

interface DocumentDownloadFormProps {
  readonly documentTitle: string;
}

export function DocumentDownloadForm({
  documentTitle,
}: DocumentDownloadFormProps) {
  const [company, setCompany] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("");
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!company.trim() || !name.trim() || !email.trim() || !role.trim()) {
      setError("4項目すべてをご入力ください。");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError("有効なメールアドレス形式で入力してください。");
      return;
    }
    setError("");
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="rounded-2xl border border-[var(--color-border-subtle)] bg-white p-6 sm:p-8">
        <div className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#FFF2EC] text-[var(--color-contrast-cta)]">
          <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
        </div>
        <h2 className="mt-4 text-lg font-bold text-[#121213]">
          資料請求の入力を確認しました
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-[var(--color-text-muted)]">
          現在プレビュー確認モードのため外部への実送信およびPDF自動配信は行われません。支援範囲・標準料金はサービスページでも全文をご確認いただけます。
        </p>
        <div className="mt-5 flex flex-col gap-3 sm:flex-row">
          <Link href="/services/" className="btn-cta-primary text-sm">
            サービス・標準料金を見る
          </Link>
          <Link href="/contact/" className="btn-cta-secondary text-sm">
            無料相談を予約する
          </Link>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="space-y-4 rounded-2xl border border-[#121213]/15 bg-white p-6 shadow-[0_8px_32px_rgba(18,18,19,0.06)] sm:p-8"
    >
      <div>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFF2EC] px-3 py-1 text-xs font-bold text-[var(--color-contrast-cta)]">
          <FileText className="h-3.5 w-3.5" aria-hidden="true" />
          入力4項目・約30秒で完了
        </span>
        <h2 className="mt-3 text-lg font-bold text-[#121213]">
          {documentTitle}
        </h2>
      </div>

      <div>
        <label htmlFor="doc-company" className="block text-xs font-bold text-[#121213]">
          貴社名 <span className="text-[var(--color-contrast-cta)]">*</span>
        </label>
        <input
          id="doc-company"
          type="text"
          required
          autoComplete="organization"
          value={company}
          onChange={(e) => setCompany(e.target.value)}
          placeholder="例）株式会社〇〇商事"
          className="mt-1 w-full rounded-lg border border-[var(--color-border-subtle)] px-3.5 py-2.5 text-sm text-[#121213]"
        />
      </div>

      <div>
        <label htmlFor="doc-name" className="block text-xs font-bold text-[#121213]">
          お名前 <span className="text-[var(--color-contrast-cta)]">*</span>
        </label>
        <input
          id="doc-name"
          type="text"
          required
          autoComplete="name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="例）山田 太郎"
          className="mt-1 w-full rounded-lg border border-[var(--color-border-subtle)] px-3.5 py-2.5 text-sm text-[#121213]"
        />
      </div>

      <div>
        <label htmlFor="doc-email" className="block text-xs font-bold text-[#121213]">
          メールアドレス <span className="text-[var(--color-contrast-cta)]">*</span>
        </label>
        <input
          id="doc-email"
          type="email"
          required
          autoComplete="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="例）taro.yamada@company.co.jp"
          className="mt-1 w-full rounded-lg border border-[var(--color-border-subtle)] px-3.5 py-2.5 text-sm text-[#121213]"
        />
      </div>

      <div>
        <label htmlFor="doc-role" className="block text-xs font-bold text-[#121213]">
          ご担当領域・役職 <span className="text-[var(--color-contrast-cta)]">*</span>
        </label>
        <input
          id="doc-role"
          type="text"
          required
          value={role}
          onChange={(e) => setRole(e.target.value)}
          placeholder="例）経営層／営業責任者／事業推進担当"
          className="mt-1 w-full rounded-lg border border-[var(--color-border-subtle)] px-3.5 py-2.5 text-sm text-[#121213]"
        />
      </div>

      {error ? (
        <p role="alert" className="text-xs font-medium text-[#C53030]">
          {error}
        </p>
      ) : null}

      <button type="submit" className="btn-cta-primary w-full text-base">
        <span>サービス資料を受け取る</span>
        <ArrowRight className="h-4 w-4" aria-hidden="true" />
      </button>

      <p className="text-xs text-[var(--color-text-muted)]">
        <Link href="/privacy/" className="inline-text-link">
          プライバシーポリシー
        </Link>
        に基づき適切に取り扱います。
      </p>
    </form>
  );
}
