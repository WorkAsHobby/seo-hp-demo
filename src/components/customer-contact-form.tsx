"use client";

import Link from "next/link";
import { ArrowRight, CheckCircle2, ShieldCheck } from "lucide-react";
import { useState, type FormEvent } from "react";
import { submitFormPayload } from "@/lib/form-submit";
import type { FormFieldSpec } from "@/lib/site-spec";

interface CustomerContactFormProps {
  readonly legalName: string;
  readonly pricingSummary: string;
  readonly fields: readonly FormFieldSpec[];
  readonly submitLabel: string;
  readonly salesSeparationNotice: string;
  readonly salesUrl: string;
  readonly reassuranceItems: readonly string[];
  readonly repPhotoSrc?: string;
  readonly repTitle: string;
  readonly repName: string;
  readonly responseSla: string;
}

export function CustomerContactForm({
  legalName,
  pricingSummary,
  fields,
  submitLabel,
  salesSeparationNotice,
  salesUrl,
  reassuranceItems,
  repPhotoSrc,
  repTitle,
  repName,
  responseSla,
}: CustomerContactFormProps) {
  const initialValues: Record<string, string> = {};
  fields.forEach((f) => {
    initialValues[f.name] = f.type === "select" && f.options?.[0] ? f.options[0] : "";
  });

  const [values, setValues] = useState<Record<string, string>>(initialValues);
  const [honeypot, setHoneypot] = useState("");
  const [agreed, setAgreed] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [submitMode, setSubmitMode] = useState<"demo" | "production">("demo");
  const [submitted, setSubmitted] = useState(false);

  function updateValue(name: string, next: string) {
    setValues((prev) => ({ ...prev, [name]: next }));
    setSubmitError("");
    setFieldErrors((prev) => {
      if (!prev[name]) return prev;
      const copy = { ...prev };
      delete copy[name];
      return copy;
    });
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitError("");
    const nextErrors: Record<string, string> = {};
    for (const field of fields) {
      const val = (values[field.name] ?? "").trim();
      if (field.required && !val) {
        nextErrors[field.name] = `${field.label}を入力してください。`;
      } else if (
        field.type === "email" &&
        val &&
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)
      ) {
        nextErrors[field.name] = "有効なメールアドレス形式で入力してください。";
      }
    }
    if (!agreed) {
      nextErrors.privacy = "プライバシーポリシーへの同意が必要です。";
    }
    if (Object.keys(nextErrors).length > 0) {
      setFieldErrors(nextErrors);
      return;
    }
    setFieldErrors({});
    setSubmitting(true);

    const res = await submitFormPayload("contact", {
      company: (values.company ?? "").trim(),
      name: (values.name ?? "").trim(),
      email: (values.email ?? "").trim(),
      tel: (values.tel ?? "").trim(),
      inquiry_type: (values.inquiry_type ?? "").trim(),
      message: (values.message ?? "").trim(),
      fields: values,
      privacy_agreed: true,
      website_honeypot: honeypot,
    });

    setSubmitting(false);
    if (!res.ok) {
      setSubmitError(res.errorMessage ?? "送信に失敗しました。時間をおいて再度お試しください。");
      return;
    }

    setSubmitMode(res.mode);
    setSubmitted(true);
  }

  return (
    <div className="grid items-start gap-8 lg:grid-cols-12">
      <div className="rounded-2xl border border-[var(--color-border-subtle)] bg-white p-5 shadow-[0_6px_28px_rgba(19,41,75,0.05)] sm:p-7 lg:col-span-7">
        {submitted ? (
          <div className="py-4" data-testid="customer-form-confirmed">
            <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#FFF4EC] text-[var(--color-contrast-cta)]">
              <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
            </div>
            <h2 className="mt-4 text-xl font-bold text-[var(--color-primary)]">
              {submitMode === "production"
                ? "お問い合わせを受け付けました"
                : "ご相談内容の入力を確認しました"}
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[var(--color-text-muted)]">
              {submitMode === "production"
                ? `ご連絡ありがとうございます。${responseSla}にて担当者より折り返しご連絡いたします。`
                : "現在プレビュー確認モードのため外部への実送信は行われません。ご入力内容は以下のとおりです。"}
            </p>
            <dl className="mt-5 divide-y divide-[var(--color-border-subtle)] rounded-xl border border-[var(--color-border-subtle)] bg-[var(--color-surface-tint)]/60 px-4 text-sm">
              {fields.map((field) => (
                <div key={field.name} className="grid gap-1 py-3 sm:grid-cols-3">
                  <dt className="text-xs font-bold text-[var(--color-text-muted)]">
                    {field.label}
                  </dt>
                  <dd className="whitespace-pre-wrap text-[var(--color-text-primary)] sm:col-span-2">
                    {values[field.name] || "—"}
                  </dd>
                </div>
              ))}
            </dl>
            <div className="mt-6 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  setValues(initialValues);
                  setAgreed(false);
                }}
                className="btn-cta-secondary text-sm"
              >
                入力内容を修正・再入力する
              </button>
              <Link href="/" className="btn-cta-primary text-sm">
                トップページへ戻る
              </Link>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="space-y-3">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -left-[9999px] h-px w-px overflow-hidden opacity-0"
            >
              <label htmlFor="contact-website-hp">Website</label>
              <input
                id="contact-website-hp"
                name="website_honeypot"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={honeypot}
                onChange={(e) => setHoneypot(e.target.value)}
              />
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              {fields.map((field) => {
                const isFull =
                  field.type === "select" ||
                  field.type === "textarea";
                const errorText = fieldErrors[field.name];
                const inputId = `contact-${field.name}`;

                return (
                  <div
                    key={field.name}
                    className={isFull ? "sm:col-span-2" : ""}
                  >
                    <label
                      htmlFor={inputId}
                      className="block text-xs font-bold text-[var(--color-primary)]"
                    >
                      {field.label}
                      {field.required ? (
                        <span className="ml-1.5 rounded bg-[#FFF4EC] px-1.5 py-0.5 text-[10px] font-bold text-[var(--color-contrast-cta)]">
                          必須
                        </span>
                      ) : null}
                    </label>

                    {field.type === "select" ? (
                      <select
                        id={inputId}
                        name={field.name}
                        required={field.required}
                        value={values[field.name] ?? ""}
                        onChange={(e) => updateValue(field.name, e.target.value)}
                        aria-invalid={Boolean(errorText)}
                        className="mt-1 w-full rounded-lg border border-[var(--color-border-subtle)] bg-white px-3.5 py-2 text-sm text-[var(--color-text-primary)] transition-colors focus:border-[var(--color-primary)]"
                      >
                        {(field.options ?? []).map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    ) : field.type === "textarea" ? (
                      <textarea
                        id={inputId}
                        name={field.name}
                        rows={3}
                        required={field.required}
                        value={values[field.name] ?? ""}
                        onChange={(e) => updateValue(field.name, e.target.value)}
                        placeholder={field.placeholder}
                        aria-invalid={Boolean(errorText)}
                        className="mt-1 w-full rounded-lg border border-[var(--color-border-subtle)] bg-white px-3.5 py-2 text-sm leading-relaxed text-[var(--color-text-primary)] transition-colors focus:border-[var(--color-primary)]"
                      />
                    ) : (
                      <input
                        id={inputId}
                        name={field.name}
                        type={field.type}
                        inputMode={field.type === "tel" ? "tel" : field.type === "email" ? "email" : undefined}
                        required={field.required}
                        autoComplete={
                          field.name === "email"
                            ? "email"
                            : field.name === "company"
                              ? "organization"
                              : field.name === "name"
                                ? "name"
                                : field.name === "tel"
                                  ? "tel"
                                  : undefined
                        }
                        value={values[field.name] ?? ""}
                        onChange={(e) => updateValue(field.name, e.target.value)}
                        placeholder={field.placeholder}
                        aria-invalid={Boolean(errorText)}
                        className="mt-1 w-full rounded-lg border border-[var(--color-border-subtle)] bg-white px-3.5 py-2 text-sm text-[var(--color-text-primary)] transition-colors focus:border-[var(--color-primary)]"
                      />
                    )}

                    {errorText ? (
                      <p role="alert" className="mt-1 text-xs font-medium text-[#B91C1C]">
                        {errorText}
                      </p>
                    ) : null}
                  </div>
                );
              })}
            </div>

            <div className="pt-0.5">
              <label className="flex min-h-[44px] cursor-pointer items-center gap-2.5 text-xs text-[var(--color-text-muted)]">
                <input
                  type="checkbox"
                  checked={agreed}
                  onChange={(e) => {
                    setAgreed(e.target.checked);
                    setFieldErrors((prev) => {
                      const copy = { ...prev };
                      delete copy.privacy;
                      return copy;
                    });
                  }}
                  className="h-4 w-4 rounded border-[var(--color-border-subtle)] accent-[var(--color-primary)]"
                />
                <span>
                  <Link href="/privacy/" className="inline-text-link">
                    プライバシーポリシー
                  </Link>
                  に同意のうえ相談を申し込む
                </span>
              </label>
              {fieldErrors.privacy ? (
                <p role="alert" className="text-xs font-medium text-[#B91C1C]">
                  {fieldErrors.privacy}
                </p>
              ) : null}
            </div>

            {submitError ? (
              <div
                role="alert"
                className="rounded-xl border border-[#FCA5A5] bg-[#FEF2F2] px-4 py-3 text-xs leading-relaxed text-[#991B1B]"
              >
                <p className="font-semibold">{submitError}</p>
              </div>
            ) : null}

            <button
              type="submit"
              disabled={submitting}
              className="btn-cta-primary w-full text-base disabled:cursor-not-allowed disabled:opacity-60"
            >
              <span>{submitting ? "送信中..." : submitLabel}</span>
              <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </button>

            <p className="pt-1 text-xs leading-relaxed text-[var(--color-text-muted)]">
              {salesSeparationNotice}{" "}
              <Link href={salesUrl} className="inline-text-link">
                営業・協業専用フォームはこちら
              </Link>
            </p>
          </form>
        )}
      </div>

      <aside className="space-y-4 lg:col-span-5">
        <div className="rounded-2xl bg-[var(--color-surface-dark)] p-6 text-white">
          <div className="flex items-center gap-3.5">
            {repPhotoSrc ? (
              /* eslint-disable-next-line @next/next/no-img-element */
              <img
                src={repPhotoSrc}
                alt={`${repTitle} ${repName}`}
                width={64}
                height={64}
                className="h-16 w-16 shrink-0 rounded-full object-cover object-top ring-2 ring-[#FDBA74]/60"
              />
            ) : null}
            <div>
              <p className="text-xs font-semibold text-[#FDBA74]">{responseSla}</p>
              <p className="mt-0.5 text-base font-bold text-white">
                {repTitle} {repName}
              </p>
              <p className="text-xs text-white/75">{legalName}</p>
            </div>
          </div>

          <ul className="mt-5 space-y-2.5 border-t border-white/15 pt-5">
            {reassuranceItems.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2.5 text-xs leading-relaxed text-white/85"
              >
                <ShieldCheck
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#FDBA74]"
                  aria-hidden="true"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-2xl border border-[var(--color-border-subtle)] bg-white p-5">
          <p className="text-xs font-bold text-[var(--color-primary)]">
            標準支援プランの目安
          </p>
          <p className="mt-1.5 text-xs leading-relaxed text-[var(--color-text-muted)]">
            {pricingSummary}
          </p>
        </div>
      </aside>
    </div>
  );
}
