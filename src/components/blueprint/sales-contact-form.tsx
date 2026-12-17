"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import styles from "./blueprint.module.css";

type SalesFormValues = {
  company: string;
  name: string;
  email: string;
  companyUrl: string;
  proposalType: string;
  message: string;
  serviceChecked: boolean;
  consent: boolean;
  website: string;
};

const PROPOSAL_TYPES = [
  "協業・パートナー提携のご提案",
  "営業・自社サービスのご提案",
  "取材・登壇・メディア掲載のご依頼",
  "その他（法人間のご連絡）",
] as const;

export function SalesContactForm() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<SalesFormValues>({
    defaultValues: {
      company: "",
      name: "",
      email: "",
      companyUrl: "",
      proposalType: "",
      message: "",
      serviceChecked: false,
      consent: false,
      website: "",
    },
  });

  const [review, setReview] = useState<SalesFormValues | null>(null);
  const reviewHeadingRef = useRef<HTMLHeadingElement>(null);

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
          aria-labelledby="sales-review-title"
          data-form-step="review"
        >
          <h2
            id="sales-review-title"
            ref={reviewHeadingRef}
            tabIndex={-1}
            style={{ fontSize: 21, margin: 0 }}
          >
            入力内容の確認（営業・協業専用／プレビュー確認専用）
          </h2>
          <p className={styles.cardBody}>
            入力内容のバリデーションおよび確認画面遷移の動作確認が完了しました。プレビュー公開環境のため、実際の外部送信は無効化されています。
          </p>
          <dl className={styles.dlTable}>
            <div className={styles.dlRow}>
              <dt>貴社名</dt>
              <dd>{review.company}</dd>
            </div>
            <div className={styles.dlRow}>
              <dt>ご担当者名</dt>
              <dd>{review.name}</dd>
            </div>
            <div className={styles.dlRow}>
              <dt>メールアドレス</dt>
              <dd>{review.email}</dd>
            </div>
            <div className={styles.dlRow}>
              <dt>貴社WebサイトURL</dt>
              <dd>{review.companyUrl}</dd>
            </div>
            <div className={styles.dlRow}>
              <dt>ご連絡種別</dt>
              <dd>{review.proposalType}</dd>
            </div>
            <div className={styles.dlRow}>
              <dt>ご提案概要</dt>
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
          aria-label="営業・協業専用フォーム（プレビュー確認専用）"
        >
          <div hidden aria-hidden="true">
            <label htmlFor="sales-honeypot">Website</label>
            <input
              id="sales-honeypot"
              tabIndex={-1}
              autoComplete="off"
              {...register("website")}
            />
          </div>

          <div className={styles.formGrid}>
            <div className={styles.field}>
              <label htmlFor="sales-company" className={styles.fieldLabel}>
                貴社名 <span className={styles.reqTag}>必須</span>
              </label>
              <input
                id="sales-company"
                type="text"
                autoComplete="organization"
                maxLength={200}
                placeholder="例：株式会社〇〇"
                className={`${styles.input} ${errors.company ? styles.inputError : ""}`}
                aria-invalid={!!errors.company}
                {...register("company", {
                  required: "貴社名を入力してください。",
                  validate: (value) =>
                    value.trim().length > 0 || "貴社名を入力してください。",
                })}
              />
              {errors.company && (
                <p className={styles.errorText} role="alert">
                  {errors.company.message}
                </p>
              )}
            </div>

            <div className={styles.field}>
              <label htmlFor="sales-name" className={styles.fieldLabel}>
                ご担当者名 <span className={styles.reqTag}>必須</span>
              </label>
              <input
                id="sales-name"
                type="text"
                autoComplete="name"
                maxLength={100}
                placeholder="例：佐藤 花子"
                className={`${styles.input} ${errors.name ? styles.inputError : ""}`}
                aria-invalid={!!errors.name}
                {...register("name", {
                  required: "ご担当者名を入力してください。",
                  validate: (value) =>
                    value.trim().length > 0 || "ご担当者名を入力してください。",
                })}
              />
              {errors.name && (
                <p className={styles.errorText} role="alert">
                  {errors.name.message}
                </p>
              )}
            </div>

            <div className={styles.field}>
              <label htmlFor="sales-email" className={styles.fieldLabel}>
                法人メールアドレス <span className={styles.reqTag}>必須</span>
              </label>
              <input
                id="sales-email"
                type="email"
                autoComplete="email"
                maxLength={254}
                placeholder="例：partner@example.co.jp"
                className={`${styles.input} ${errors.email ? styles.inputError : ""}`}
                aria-invalid={!!errors.email}
                {...register("email", {
                  required: "メールアドレスを入力してください。",
                  pattern: {
                    value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                    message: "メールアドレスの形式をご確認ください。",
                  },
                })}
              />
              {errors.email && (
                <p className={styles.errorText} role="alert">
                  {errors.email.message}
                </p>
              )}
            </div>

            <div className={styles.field}>
              <label htmlFor="sales-url" className={styles.fieldLabel}>
                貴社WebサイトURL <span className={styles.reqTag}>必須</span>
              </label>
              <input
                id="sales-url"
                type="url"
                maxLength={300}
                placeholder="https://example.co.jp"
                className={`${styles.input} ${errors.companyUrl ? styles.inputError : ""}`}
                aria-invalid={!!errors.companyUrl}
                {...register("companyUrl", {
                  required: "貴社WebサイトURLを入力してください。",
                  pattern: {
                    value: /^https?:\/\/[^\s/$.?#].[^\s]*$/i,
                    message: "https:// から始まる正しいURLを入力してください。",
                  },
                })}
              />
              {errors.companyUrl && (
                <p className={styles.errorText} role="alert">
                  {errors.companyUrl.message}
                </p>
              )}
            </div>

            <div className={`${styles.field} ${styles.fieldFull}`}>
              <label htmlFor="sales-type" className={styles.fieldLabel}>
                ご連絡種別 <span className={styles.reqTag}>必須</span>
              </label>
              <select
                id="sales-type"
                className={`${styles.select} ${errors.proposalType ? styles.inputError : ""}`}
                aria-invalid={!!errors.proposalType}
                {...register("proposalType", {
                  required: "ご連絡種別を選択してください。",
                })}
              >
                <option value="">選択してください</option>
                {PROPOSAL_TYPES.map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>
              {errors.proposalType && (
                <p className={styles.errorText} role="alert">
                  {errors.proposalType.message}
                </p>
              )}
            </div>

            <div className={`${styles.field} ${styles.fieldFull}`}>
              <label htmlFor="sales-message" className={styles.fieldLabel}>
                ご提案概要・当社との接点 <span className={styles.reqTag}>必須</span>
              </label>
              <textarea
                id="sales-message"
                rows={4}
                maxLength={5000}
                placeholder="WorkAsHobbyのどの事業・課題に対するご提案か、具体的な協業内容や費用条件の目安をご記入ください。"
                className={`${styles.textarea} ${errors.message ? styles.inputError : ""}`}
                aria-invalid={!!errors.message}
                {...register("message", {
                  required: "ご提案概要を入力してください。",
                  minLength: {
                    value: 20,
                    message: "具体的な内容を20文字以上でご記入ください。",
                  },
                })}
              />
              {errors.message && (
                <p className={styles.errorText} role="alert">
                  {errors.message.message}
                </p>
              )}
            </div>
          </div>

          <label className={styles.consentLabel}>
            <input
              type="checkbox"
              aria-invalid={!!errors.serviceChecked}
              {...register("serviceChecked", {
                required:
                  "当社のサービス内容をご確認のうえチェックしてください。",
              })}
            />
            <span>
              WorkAsHobbyの主要サービス（
              <Link href="/ai" className={styles.inlineTextLink}>
                AI活用支援
              </Link>
              ・
              <Link href="/sales-enablement" className={styles.inlineTextLink}>
                営業組織づくり
              </Link>
              ）の記載内容を確認したうえでご連絡しています。
            </span>
          </label>
          {errors.serviceChecked && (
            <p className={styles.errorText} role="alert" style={{ marginTop: 4 }}>
              {errors.serviceChecked.message}
            </p>
          )}

          <label className={styles.consentLabel}>
            <input
              type="checkbox"
              aria-invalid={!!errors.consent}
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
            <p className={styles.errorText} role="alert" style={{ marginTop: 4 }}>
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
        <strong>サービス導入をご検討中のお客様へ：</strong>
        AI活用支援・営業組織構築などのご相談は、より簡潔に入力できる
        <Link href="/contact" className={styles.inlineTextLink}>
          お客様専用 無料相談フォーム
        </Link>
        をご利用ください。
      </div>
    </div>
  );
}
