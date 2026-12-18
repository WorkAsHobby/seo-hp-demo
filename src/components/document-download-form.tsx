"use client";

import Link from "next/link";
import { ArrowRight, CheckCircle2, Download, FileText } from "lucide-react";
import { useState, type FormEvent } from "react";
import { submitFormPayload } from "@/lib/form-submit";

interface DocumentDownloadFormProps {
  readonly documentTitle: string;
  readonly documentAssetUrl?: string;
}

export function DocumentDownloadForm({
  documentTitle,
  documentAssetUrl,
}: DocumentDownloadFormProps) {
  const [company, setCompany] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitMode, setSubmitMode] = useState<"demo" | "production">("demo");
  const [submitted, setSubmitted] = useState(false);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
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
    setSubmitting(true);

    const res = await submitFormPayload("download", {
      document_title: documentTitle,
      ...(documentAssetUrl ? { document_asset_url: documentAssetUrl } : {}),
      company: company.trim(),
      name: name.trim(),
      email: email.trim(),
      role: role.trim(),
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

  if (submitted) {
    return (
      <div
        className="rounded-2xl border border-[var(--color-border-subtle)] bg-white p-6 sm:p-8"
        data-testid="download-form-confirmed"
      >
        <div className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#FFF4EC] text-[var(--color-contrast-cta)]">
          <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
        </div>
        <h2 className="mt-4 text-lg font-bold text-[var(--color-primary)]">
          {submitMode === "production"
            ? "資料請求を受け付けました"
            : "資料請求の入力を確認しました"}
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-[var(--color-text-muted)]">
          {submitMode === "production"
            ? documentAssetUrl
              ? "ご請求ありがとうございます。下のボタンから資料をダウンロードいただけます。"
              : "ご請求ありがとうございます。ご入力いただいたメールアドレス宛に担当より資料をお送りいたします。"
            : "現在プレビュー確認モードのため実際の外部送信およびPDF自動配信は行われません。サービス詳細・標準料金は各ページでも全文をご確認いただけます。"}
        </p>

        {submitMode === "production" && documentAssetUrl ? (
          <div className="mt-5">
            <a
              href={documentAssetUrl}
              download
              className="btn-cta-primary w-full text-sm"
            >
              <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>資料をダウンロードする</span>
            </a>
          </div>
        ) : null}

        <div className="mt-5 flex flex-col gap-3 sm:flex-row">
          <Link href="/service/" className="btn-cta-primary text-sm">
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
      className="space-y-4 rounded-2xl border border-[var(--color-border-subtle)] bg-white p-6 shadow-[0_8px_32px_rgba(19,41,75,0.06)] sm:p-8"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-[9999px] h-px w-px overflow-hidden opacity-0"
      >
        <label htmlFor="doc-website-hp">Website</label>
        <input
          id="doc-website-hp"
          name="website_honeypot"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
        />
      </div>
      <div>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFF4EC] px-3 py-1 text-xs font-bold text-[var(--color-contrast-cta)]">
          <FileText className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          入力4項目・約30秒で完了
        </span>
        <h2 className="mt-3 text-lg font-bold text-[var(--color-primary)]">
          {documentTitle}
        </h2>
      </div>

      <div>
        <label htmlFor="doc-company" className="block text-xs font-bold text-[var(--color-primary)]">
          貴社名 <span className="text-[var(--color-contrast-cta)]">*</span>
        </label>
        <input
          id="doc-company"
          type="text"
          required
          autoComplete="organization"
          value={company}
          onChange={(e) => setCompany(e.target.value)}
          placeholder="例）株式会社〇〇"
          className="mt-1 w-full rounded-lg border border-[var(--color-border-subtle)] px-3.5 py-2.5 text-sm text-[var(--color-text-primary)]"
        />
      </div>

      <div>
        <label htmlFor="doc-name" className="block text-xs font-bold text-[var(--color-primary)]">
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
          className="mt-1 w-full rounded-lg border border-[var(--color-border-subtle)] px-3.5 py-2.5 text-sm text-[var(--color-text-primary)]"
        />
      </div>

      <div>
        <label htmlFor="doc-email" className="block text-xs font-bold text-[var(--color-primary)]">
          メールアドレス <span className="text-[var(--color-contrast-cta)]">*</span>
        </label>
        <input
          id="doc-email"
          type="email"
          required
          autoComplete="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="例）info@example.jp"
          className="mt-1 w-full rounded-lg border border-[var(--color-border-subtle)] px-3.5 py-2.5 text-sm text-[var(--color-text-primary)]"
        />
      </div>

      <div>
        <label htmlFor="doc-role" className="block text-xs font-bold text-[var(--color-primary)]">
          ご担当領域・役職 <span className="text-[var(--color-contrast-cta)]">*</span>
        </label>
        <input
          id="doc-role"
          type="text"
          required
          value={role}
          onChange={(e) => setRole(e.target.value)}
          placeholder="例）経営層／事業責任者／業務推進担当"
          className="mt-1 w-full rounded-lg border border-[var(--color-border-subtle)] px-3.5 py-2.5 text-sm text-[var(--color-text-primary)]"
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
        className="btn-cta-primary w-full text-base disabled:cursor-not-allowed disabled:opacity-60"
      >
        <span>{submitting ? "送信中..." : "サービス資料を受け取る"}</span>
        <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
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
