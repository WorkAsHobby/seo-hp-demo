"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import styles from "./blueprint.module.css";

type CustomerFormValues = {
  name: string;
  company: string;
  email: string;
  phone: string;
  category: string;
  message: string;
  consent: boolean;
  website: string;
};

const CUSTOMER_CATEGORIES = [
  "AI活用支援（業務実装・コンサルティング）",
  "営業組織づくり・研修",
  "副業人材マッチング・BPO",
  "副業支援プログラム（個人向け）",
  "まずは適用できる業務を相談したい",
] as const;

const SERVICE_QUERY_MAP: Readonly<Record<string, string>> = {
  ai: CUSTOMER_CATEGORIES[0],
  "sales-enablement": CUSTOMER_CATEGORIES[1],
  staffing: CUSTOMER_CATEGORIES[2],
  bootcamp: CUSTOMER_CATEGORIES[3],
};

export function CustomerContactForm() {
  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<CustomerFormValues>({
    defaultValues: {
      name: "",
      company: "",
      email: "",
      phone: "",
      category: "",
      message: "",
      consent: false,
      website: "",
    },
  });

  const [review, setReview] = useState<CustomerFormValues | null>(null);
  const reviewHeadingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const service = new URLSearchParams(window.location.search).get("service");
    if (service && SERVICE_QUERY_MAP[service]) {
      setValue("category", SERVICE_QUERY_MAP[service]);
    }
  }, [setValue]);

  useEffect(() => {
    if (review) {
      reviewHeadingRef.current?.focus();
    }
  }, [review]);

  return (
    <div>
      <div
        className={styles.placeholderBox}
        role="note"
        style={{ marginBottom: 20 }}
      >
        <div style={{ marginBottom: 6 }}>
          <span className={styles.placeholderBadge}>
            プレビュー確認専用（送信無効）
          </span>
        </div>
        <p style={{ margin: 0, fontSize: 13.5, lineHeight: 1.7 }}>
          本フォームは公開前プレビュー確認用のサンプル表示です。入力バリデーションおよび確認画面への遷移のみ動作し、外部サーバーへの送信は一切行われません。
        </p>
      </div>

      {review ? (
        <section
          className={styles.reviewBox}
          aria-labelledby="customer-review-title"
          data-form-step="review"
        >
          <h2
            id="customer-review-title"
            ref={reviewHeadingRef}
            tabIndex={-1}
            style={{ fontSize: 21, margin: 0 }}
          >
            入力内容の確認（プレビュー確認専用）
          </h2>
          <p className={styles.cardBody}>
            入力内容のバリデーションおよび確認画面遷移の動作確認が完了しました。プレビュー公開環境のため、実際の外部送信は無効化されています。
          </p>

          <dl className={styles.dlTable}>
            <div className={styles.dlRow}>
              <dt>お名前</dt>
              <dd>{review.name}</dd>
            </div>
            <div className={styles.dlRow}>
              <dt>会社名</dt>
              <dd>{review.company || "（未入力）"}</dd>
            </div>
            <div className={styles.dlRow}>
              <dt>メールアドレス</dt>
              <dd>{review.email}</dd>
            </div>
            <div className={styles.dlRow}>
              <dt>電話番号</dt>
              <dd>{review.phone || "（未入力）"}</dd>
            </div>
            <div className={styles.dlRow}>
              <dt>ご相談内容</dt>
              <dd>{review.category}</dd>
            </div>
            <div className={styles.dlRow}>
              <dt>お問い合わせ内容</dt>
              <dd style={{ whiteSpace: "pre-wrap" }}>{review.message}</dd>
            </div>
          </dl>

          <div className={styles.ctaGroup} style={{ marginTop: 8 }}>
            <button
              type="button"
              className={styles.ctaButton}
              disabled
              aria-disabled="true"
              style={{ opacity: 0.6, cursor: "not-allowed" }}
            >
              送信無効（プレビュー確認専用）
            </button>
            <button
              type="button"
              className={styles.secondaryButton}
              onClick={() => setReview(null)}
            >
              入力画面へ戻る
            </button>
          </div>
        </section>
      ) : (
        <form
          onSubmit={handleSubmit((values) => setReview({ ...values }))}
          noValidate
          aria-label="お客様専用 無料相談フォーム（プレビュー確認専用）"
        >
          <div hidden aria-hidden="true">
            <label htmlFor="customer-honeypot">Website</label>
            <input
              id="customer-honeypot"
              tabIndex={-1}
              autoComplete="off"
              {...register("website")}
            />
          </div>

          <div className={styles.formGrid}>
            <div className={styles.field}>
              <label htmlFor="customer-name" className={styles.fieldLabel}>
                お名前 <span className={styles.reqTag}>必須</span>
              </label>
              <input
                id="customer-name"
                type="text"
                autoComplete="name"
                maxLength={100}
                placeholder="例：山田 太郎"
                className={`${styles.input} ${errors.name ? styles.inputError : ""}`}
                aria-invalid={!!errors.name}
                aria-describedby={
                  errors.name ? "customer-name-error" : undefined
                }
                {...register("name", {
                  required: "お名前を入力してください。",
                  validate: (value) =>
                    value.trim().length > 0 || "お名前を入力してください。",
                })}
              />
              {errors.name && (
                <p
                  id="customer-name-error"
                  className={styles.errorText}
                  role="alert"
                >
                  {errors.name.message}
                </p>
              )}
            </div>

            <div className={styles.field}>
              <label htmlFor="customer-company" className={styles.fieldLabel}>
                会社名 <span className={styles.optTag}>任意</span>
              </label>
              <input
                id="customer-company"
                type="text"
                autoComplete="organization"
                maxLength={200}
                placeholder="例：株式会社〇〇"
                className={styles.input}
                {...register("company")}
              />
            </div>

            <div className={styles.field}>
              <label htmlFor="customer-email" className={styles.fieldLabel}>
                メールアドレス <span className={styles.reqTag}>必須</span>
              </label>
              <input
                id="customer-email"
                type="email"
                autoComplete="email"
                maxLength={254}
                placeholder="例：name@example.co.jp"
                className={`${styles.input} ${errors.email ? styles.inputError : ""}`}
                aria-invalid={!!errors.email}
                aria-describedby={
                  errors.email ? "customer-email-error" : undefined
                }
                {...register("email", {
                  required: "メールアドレスを入力してください。",
                  pattern: {
                    value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                    message: "メールアドレスの形式をご確認ください。",
                  },
                })}
              />
              {errors.email && (
                <p
                  id="customer-email-error"
                  className={styles.errorText}
                  role="alert"
                >
                  {errors.email.message}
                </p>
              )}
            </div>

            <div className={styles.field}>
              <label htmlFor="customer-phone" className={styles.fieldLabel}>
                電話番号 <span className={styles.optTag}>任意</span>
              </label>
              <input
                id="customer-phone"
                type="tel"
                autoComplete="tel"
                maxLength={50}
                placeholder="例：03-0000-0000"
                className={styles.input}
                {...register("phone")}
              />
            </div>

            <div className={`${styles.field} ${styles.fieldFull}`}>
              <label htmlFor="customer-category" className={styles.fieldLabel}>
                ご相談内容 <span className={styles.reqTag}>必須</span>
              </label>
              <select
                id="customer-category"
                className={`${styles.select} ${errors.category ? styles.inputError : ""}`}
                aria-invalid={!!errors.category}
                aria-describedby={
                  errors.category ? "customer-category-error" : undefined
                }
                {...register("category", {
                  required: "ご相談内容を選択してください。",
                })}
              >
                <option value="">選択してください</option>
                {CUSTOMER_CATEGORIES.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
              {errors.category && (
                <p
                  id="customer-category-error"
                  className={styles.errorText}
                  role="alert"
                >
                  {errors.category.message}
                </p>
              )}
            </div>

            <div className={`${styles.field} ${styles.fieldFull}`}>
              <label htmlFor="customer-message" className={styles.fieldLabel}>
                お問い合わせ内容 <span className={styles.reqTag}>必須</span>
              </label>
              <textarea
                id="customer-message"
                rows={4}
                maxLength={5000}
                placeholder="例：法人営業（社員20名）の提案準備と商談後フォローに時間がかかっているため、AI活用の優先業務と費用感を相談したい。"
                className={`${styles.textarea} ${errors.message ? styles.inputError : ""}`}
                aria-invalid={!!errors.message}
                aria-describedby={
                  errors.message ? "customer-message-error" : undefined
                }
                {...register("message", {
                  required: "お問い合わせ内容を入力してください。",
                  validate: (value) =>
                    value.trim().length > 0 ||
                    "お問い合わせ内容を入力してください。",
                })}
              />
              {errors.message && (
                <p
                  id="customer-message-error"
                  className={styles.errorText}
                  role="alert"
                >
                  {errors.message.message}
                </p>
              )}
            </div>
          </div>

          <label className={styles.consentLabel}>
            <input
              type="checkbox"
              aria-invalid={!!errors.consent}
              aria-describedby={
                errors.consent ? "customer-consent-error" : undefined
              }
              {...register("consent", {
                required: "プライバシーポリシーへの同意が必要です。",
              })}
            />
            <span>
              <Link
                href="/privacy"
                className={styles.inlineTextLink}
                target="_blank"
                rel="noopener noreferrer"
              >
                プライバシーポリシー
              </Link>
              に同意して入力内容を確認します。
            </span>
          </label>
          {errors.consent && (
            <p
              id="customer-consent-error"
              className={styles.errorText}
              role="alert"
              style={{ marginTop: 6 }}
            >
              {errors.consent.message}
            </p>
          )}

          <div className={styles.ctaGroup} style={{ marginTop: 18 }}>
            <button type="submit" className={styles.ctaButton}>
              入力内容を確認する（プレビュー・送信されません）
            </button>
          </div>
        </form>
      )}

      <div className={styles.salesSeparationNotice}>
        <strong>営業・協業・取材のご連絡について：</strong>
        本フォームはサービス導入をご検討中のお客様専用です。営業・パートナー提携・取材のご連絡は、
        <Link href="/contact/sales" className={styles.inlineTextLink}>
          営業・協業専用フォーム
        </Link>
        よりお送りください。
      </div>
    </div>
  );
}
