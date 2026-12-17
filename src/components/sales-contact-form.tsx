"use client";

import Link from "next/link";
import { ArrowRight, CheckCircle2, HelpCircle } from "lucide-react";
import { useState, type FormEvent } from "react";
import type { QuizQuestionSpec } from "@/lib/site-spec";

interface SalesContactFormProps {
  readonly acceptedTopics: readonly string[];
  readonly quizQuestions: readonly QuizQuestionSpec[];
}

export function SalesContactForm({
  acceptedTopics,
  quizQuestions,
}: SalesContactFormProps) {
  const [topic, setTopic] = useState(acceptedTopics[0] ?? "");
  const [company, setCompany] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [website, setWebsite] = useState("");
  const [message, setMessage] = useState("");
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const nextErrors: Record<string, string> = {};
    if (!company.trim()) nextErrors.company = "貴社名を入力してください。";
    if (!name.trim()) nextErrors.name = "ご担当者様名を入力してください。";
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = "有効なメールアドレスを入力してください。";
    }
    if (!website.trim() || !/^https?:\/\//i.test(website.trim())) {
      nextErrors.website = "https:// から始まる貴社サイトURLを入力してください。";
    }
    if (!message.trim()) nextErrors.message = "ご提案・ご連絡内容を入力してください。";

    for (const q of quizQuestions) {
      const selected = answers[q.id];
      if (!selected) {
        nextErrors[q.id] = "確認設問の回答を選択してください。";
      } else if (selected !== q.correct_answer) {
        nextErrors[q.id] = `回答が一致しません。${q.verification_hint}`;
      }
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }
    setErrors({});
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div
        className="rounded-2xl border border-[var(--color-border-subtle)] bg-white p-7 sm:p-9"
        data-testid="sales-form-confirmed"
      >
        <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#FFF2EC] text-[var(--color-contrast-cta)]">
          <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
        </div>
        <h2 className="mt-4 text-xl font-bold text-[#121213]">
          確認設問を通過し、入力内容を確認しました
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-[var(--color-text-muted)]">
          現在プレビュー確認モードのため外部への実送信は行われません。本番環境では顧客リードとは分離された専用通知経路へ振り分けられます。
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => setSubmitted(false)}
            className="btn-cta-secondary text-sm"
          >
            入力画面へ戻る
          </button>
          <Link href="/" className="btn-cta-primary text-sm">
            トップページへ戻る
          </Link>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="space-y-6 rounded-2xl border border-[var(--color-border-subtle)] bg-white p-6 sm:p-8"
    >
      <div className="rounded-xl border border-[#121213]/15 bg-[var(--color-surface-tint)] p-5">
        <div className="flex items-center gap-2 text-sm font-bold text-[#121213]">
          <HelpCircle
            className="h-4 w-4 text-[var(--color-contrast-cta)]"
            aria-hidden="true"
          />
          <span>事前確認設問（全問正解で送信確認へ進めます）</span>
        </div>
        <p className="mt-1.5 text-xs leading-relaxed text-[var(--color-text-muted)]">
          一斉自動送信を防ぎ、当社のサービスページ（/ai/）・選ばれる理由ページ（/why-wah/）をご確認いただいたうえでの協業・取材・ご提案を確実に拝見するため、以下の設問へご回答ください。
        </p>

        <div className="mt-4 space-y-5">
          {quizQuestions.map((q, index) => (
            <fieldset key={q.id} className="space-y-2.5">
              <legend className="text-sm font-bold text-[#121213]">
                確認{index + 1}. {q.question}
              </legend>
              <div className="grid gap-2.5 sm:grid-cols-3">
                {q.options.map((option) => {
                  const checked = answers[q.id] === option;
                  return (
                    <label
                      key={option}
                      className={`flex min-h-[48px] cursor-pointer items-center gap-2 rounded-lg border px-3.5 py-2.5 text-sm leading-snug transition-colors ${
                        checked
                          ? "border-[#121213] bg-[#121213] font-semibold text-white"
                          : "border-[var(--color-border-subtle)] bg-white text-[#121213] hover:border-[#121213]/45"
                      }`}
                    >
                      <input
                        type="radio"
                        name={q.id}
                        value={option}
                        checked={checked}
                        onChange={() => {
                          setAnswers((prev) => ({ ...prev, [q.id]: option }));
                          setErrors((prev) => {
                            const copy = { ...prev };
                            delete copy[q.id];
                            return copy;
                          });
                        }}
                        className="sr-only"
                      />
                      <span>{option}</span>
                    </label>
                  );
                })}
              </div>
              {errors[q.id] ? (
                <p role="alert" className="text-xs font-medium text-[#C53030]">
                  {errors[q.id]}
                </p>
              ) : null}
            </fieldset>
          ))}
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label htmlFor="sales-topic" className="block text-xs font-bold text-[#121213]">
            ご連絡種別
          </label>
          <select
            id="sales-topic"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            className="mt-1 w-full rounded-lg border border-[var(--color-border-subtle)] bg-white px-3.5 py-2.5 text-sm text-[#121213]"
          >
            {acceptedTopics.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="sales-company" className="block text-xs font-bold text-[#121213]">
            貴社名 <span className="text-[var(--color-contrast-cta)]">*</span>
          </label>
          <input
            id="sales-company"
            type="text"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            placeholder="株式会社〇〇"
            className="mt-1 w-full rounded-lg border border-[var(--color-border-subtle)] px-3.5 py-2.5 text-sm text-[#121213]"
          />
          {errors.company ? (
            <p role="alert" className="mt-1 text-xs text-[#C53030]">
              {errors.company}
            </p>
          ) : null}
        </div>

        <div>
          <label htmlFor="sales-name" className="block text-xs font-bold text-[#121213]">
            ご担当者様名 <span className="text-[var(--color-contrast-cta)]">*</span>
          </label>
          <input
            id="sales-name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="佐藤 花子"
            className="mt-1 w-full rounded-lg border border-[var(--color-border-subtle)] px-3.5 py-2.5 text-sm text-[#121213]"
          />
          {errors.name ? (
            <p role="alert" className="mt-1 text-xs text-[#C53030]">
              {errors.name}
            </p>
          ) : null}
        </div>

        <div>
          <label htmlFor="sales-email" className="block text-xs font-bold text-[#121213]">
            メールアドレス <span className="text-[var(--color-contrast-cta)]">*</span>
          </label>
          <input
            id="sales-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="hanako.sato@partner.co.jp"
            className="mt-1 w-full rounded-lg border border-[var(--color-border-subtle)] px-3.5 py-2.5 text-sm text-[#121213]"
          />
          {errors.email ? (
            <p role="alert" className="mt-1 text-xs text-[#C53030]">
              {errors.email}
            </p>
          ) : null}
        </div>

        <div>
          <label htmlFor="sales-website" className="block text-xs font-bold text-[#121213]">
            貴社サイトURL <span className="text-[var(--color-contrast-cta)]">*</span>
          </label>
          <input
            id="sales-website"
            type="url"
            value={website}
            onChange={(e) => setWebsite(e.target.value)}
            placeholder="https://company.co.jp"
            className="mt-1 w-full rounded-lg border border-[var(--color-border-subtle)] px-3.5 py-2.5 text-sm text-[#121213]"
          />
          {errors.website ? (
            <p role="alert" className="mt-1 text-xs text-[#C53030]">
              {errors.website}
            </p>
          ) : null}
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="sales-message" className="block text-xs font-bold text-[#121213]">
            ご提案・ご連絡内容 <span className="text-[var(--color-contrast-cta)]">*</span>
          </label>
          <textarea
            id="sales-message"
            rows={4}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="協業のご趣旨や取材企画・ご提案の概要をご記入ください。"
            className="mt-1 w-full rounded-lg border border-[var(--color-border-subtle)] px-3.5 py-2.5 text-sm text-[#121213]"
          />
          {errors.message ? (
            <p role="alert" className="mt-1 text-xs text-[#C53030]">
              {errors.message}
            </p>
          ) : null}
        </div>
      </div>

      <button type="submit" className="btn-cta-primary w-full sm:w-auto">
        <span>営業・協業の内容を送信確認する</span>
        <ArrowRight className="h-4 w-4" aria-hidden="true" />
      </button>
    </form>
  );
}
