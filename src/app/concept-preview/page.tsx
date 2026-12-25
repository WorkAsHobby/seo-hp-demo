import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Calendar,
  CheckCircle2,
  FileText,
  ShieldCheck,
} from "lucide-react";
import {
  CaseSystemDiagram,
  HeroFlowDiagram,
} from "@/components/concept-preview-diagrams";
import { ConceptPreviewHeader } from "@/components/concept-preview-header";
import { JsonLdScripts } from "@/components/json-ld";
import { getPublishedColumns } from "@/lib/columns";
import {
  CONCEPT_PREVIEW_ANONYMIZED_CASES,
  CONCEPT_PREVIEW_AUDIENCE_BARRIERS,
  CONCEPT_PREVIEW_FAQS,
  CONCEPT_PREVIEW_HERO_METRICS,
  CONCEPT_PREVIEW_META,
  CONCEPT_PREVIEW_NAMED_CASES,
  CONCEPT_PREVIEW_OFFICIAL_LINKS,
  CONCEPT_PREVIEW_ORG_DESCRIPTION,
  CONCEPT_PREVIEW_ORG_LEGAL_NAME,
  CONCEPT_PREVIEW_OTHER_BUSINESSES,
  CONCEPT_PREVIEW_PATH,
  CONCEPT_PREVIEW_SAFETY_STANDARDS,
  CONCEPT_PREVIEW_SERVICE_DOMAINS,
  conceptPreviewOrganizationJsonLd,
  conceptPreviewServiceJsonLd,
  type ConceptCaseStudy,
} from "@/lib/concept-preview-data";
import { faqPageJsonLd } from "@/lib/json-ld";
import { buildPageMetadata } from "@/lib/metadata";
import { assetUrl, getSiteSpec } from "@/lib/site-spec";
import "./concept-preview.css";

export function generateMetadata() {
  // デモ環境では SITE_MODE=demo により noindex, nofollow。
  // 将来 production ビルドされた場合でも本プレビュー経路は意図的 noindex を維持する。
  return buildPageMetadata(CONCEPT_PREVIEW_META, CONCEPT_PREVIEW_PATH, {
    noindex: true,
  });
}

function FeaturedCaseCard({ item }: { readonly item: ConceptCaseStudy }) {
  return (
    <article id={item.id} className="cp-case-feature-card">
      <div className="cp-case-feature-body">
        <div className="cp-case-topline">
          <span className="cp-case-num">CASE {item.number}</span>
          <span
            className={`cp-case-badge ${
              item.disclosure === "named"
                ? "cp-case-badge-named"
                : "cp-case-badge-anon"
            }`}
          >
            {item.disclosure === "named" ? "実名導入事例" : "公開確認中・業種表記"}
          </span>
        </div>

        <div className="cp-case-client-block">
          <p className="cp-case-client-name">
            {item.clientLabel}
            {item.personLabel ? (
              <span className="cp-case-person-name">｜{item.personLabel}</span>
            ) : null}
          </p>
          <p className="cp-case-industry">{item.industryScale}</p>
        </div>

        <h4 className="cp-case-headline">{item.headline}</h4>

        <div className="cp-case-metrics-row">
          {item.metrics.map((m) => (
            <div key={m.label} className="cp-case-metric-pill">
              <span className="cp-case-metric-label">{m.label}</span>
              <span className="cp-case-metric-values">
                <span className="cp-case-metric-before">{m.before}</span>
                <span className="cp-case-metric-arrow" aria-hidden="true">
                  →
                </span>
                <span className="cp-case-metric-after">{m.after}</span>
              </span>
              {m.subnote ? (
                <span className="cp-case-metric-sub">{m.subnote}</span>
              ) : null}
            </div>
          ))}
        </div>

        <dl className="cp-case-details">
          <div className="cp-case-detail-row">
            <dt>導入前の困りごと</dt>
            <dd>{item.problemQuote}</dd>
          </div>
          <div className="cp-case-detail-row">
            <dt className="cp-dt-accent">当社が作った実物</dt>
            <dd>{item.builtSystem}</dd>
          </div>
          <div className="cp-case-detail-row">
            <dt className="cp-dt-impact">どう変わったか</dt>
            <dd>
              <ul className="cp-case-outcome-list">
                {item.outcomePoints.map((pt) => (
                  <li key={pt}>{pt}</li>
                ))}
              </ul>
            </dd>
          </div>
        </dl>

        <figure className="cp-case-quote-box">
          <p className="cp-case-quote-label">ご本人の一言</p>
          <blockquote className="cp-case-quote-text">{item.voiceQuote}</blockquote>
          <figcaption className="cp-case-quote-meta">
            <span>{item.sourceNote}</span>
            {item.anonymizationNote ? (
              <span className="cp-case-anon-note">{item.anonymizationNote}</span>
            ) : null}
          </figcaption>
        </figure>
      </div>

      {item.diagramKey ? (
        <div className="cp-case-feature-visual">
          <figure className="cp-case-diagram-figure">
            <CaseSystemDiagram diagramKey={item.diagramKey} />
            {item.diagramCaption ? (
              <figcaption className="cp-case-diagram-caption">
                {item.diagramCaption}
              </figcaption>
            ) : null}
          </figure>
        </div>
      ) : null}
    </article>
  );
}

function CompactCaseCard({ item }: { readonly item: ConceptCaseStudy }) {
  return (
    <article id={item.id} className="cp-case-compact-card">
      <div className="cp-case-compact-top">
        <div className="cp-case-topline">
          <span className="cp-case-num">CASE {item.number}</span>
          <span className="cp-case-badge cp-case-badge-anon">
            公開確認中・業種表記
          </span>
        </div>

        <div className="cp-case-client-block">
          <p className="cp-case-client-name">{item.clientLabel}</p>
          <p className="cp-case-industry">{item.industryScale}</p>
        </div>

        <h4 className="cp-case-headline cp-case-headline-compact">
          {item.headline}
        </h4>

        <div className="cp-case-metrics-row">
          {item.metrics.map((m) => (
            <div key={m.label} className="cp-case-metric-pill cp-case-metric-pill-full">
              <span className="cp-case-metric-label">{m.label}</span>
              <span className="cp-case-metric-values">
                <span className="cp-case-metric-before">{m.before}</span>
                <span className="cp-case-metric-arrow" aria-hidden="true">
                  →
                </span>
                <span className="cp-case-metric-after">{m.after}</span>
              </span>
            </div>
          ))}
        </div>

        <dl className="cp-case-details cp-case-details-compact">
          <div className="cp-case-detail-row">
            <dt>導入前の困りごと</dt>
            <dd>{item.problemQuote}</dd>
          </div>
          <div className="cp-case-detail-row">
            <dt className="cp-dt-accent">当社が作った実物</dt>
            <dd>{item.builtSystem}</dd>
          </div>
          <div className="cp-case-detail-row">
            <dt className="cp-dt-impact">どう変わったか</dt>
            <dd>
              <ul className="cp-case-outcome-list">
                {item.outcomePoints.map((pt) => (
                  <li key={pt}>{pt}</li>
                ))}
              </ul>
            </dd>
          </div>
        </dl>
      </div>

      <figure className="cp-case-quote-box">
        <p className="cp-case-quote-label">ご本人の一言</p>
        <blockquote className="cp-case-quote-text">{item.voiceQuote}</blockquote>
        <figcaption className="cp-case-quote-meta">
          <span>{item.sourceNote}</span>
          {item.anonymizationNote ? (
            <span className="cp-case-anon-note">{item.anonymizationNote}</span>
          ) : null}
        </figcaption>
      </figure>
    </article>
  );
}

export default function ConceptPreviewPage() {
  const spec = getSiteSpec();
  const cp = spec.company_profile;
  const rep = cp.representative;
  const articles = getPublishedColumns().slice(0, 3);
  const featuredAnonymizedCase = CONCEPT_PREVIEW_ANONYMIZED_CASES[0];
  const gridAnonymizedCases = CONCEPT_PREVIEW_ANONYMIZED_CASES.slice(1);

  // 表示・公開範囲と整合する構造化データのみ出力する:
  // - Organization / Service / FAQPage: 画面表示（法人名義・サービス「AIの右腕」・料金プラン・FAQ 6問）と1対1一致
  // - WebSite: トップ(/)専用のため除外
  // - BreadcrumbList: 画面上にパンくずUIを持たない単独LP体裁を保つため表示整合上除外
  // - Article: コラム記事(/column/[slug]/)ではないため除外
  const jsonLd = [
    conceptPreviewOrganizationJsonLd(),
    conceptPreviewServiceJsonLd(),
    faqPageJsonLd(CONCEPT_PREVIEW_FAQS),
  ];

  return (
    <div id="top" className="cp-root">
      <JsonLdScripts items={jsonLd} />
      <a className="cp-skip-link" href="#main-content">
        本文へ移動
      </a>

      {/* 区切り1：ヘッダー・グローバルナビ */}
      <ConceptPreviewHeader logoSrc={assetUrl(cp.logo_asset)} />

      <main id="main-content">
        {/* 区切り2：ファーストビュー＋概念図＋実績数字サマリー帯 */}
        <section className="cp-screen cp-hero-screen" aria-labelledby="concept">
          <div className="cp-wrap cp-hero-shell">
            <div className="cp-hero">
              <div className="cp-hero-copy">
                <p className="cp-brand">
                  <span className="cp-brand-rule" aria-hidden="true" />
                  <span>AIの右腕</span>
                  <span className="cp-brand-sub">法人AI業務実装・定着伴走</span>
                </p>
                <h1 id="concept">
                  <span>本業の業績と、</span>
                  <span>利益構造を変える。</span>
                </h1>
                <p className="cp-hero-lead">
                  売上と利益に効く仕事を選び、AIを御社の業務に組み込む。生まれた時間とお金を、本業を伸ばすために活かす支援です。
                </p>
                <div className="cp-hero-actions">
                  <a className="cp-cta-button" href="#contact">
                    <span>無料相談を申し込む</span>
                    <ArrowRight className="cp-arrow-icon" aria-hidden="true" />
                  </a>
                  <a className="cp-btn-outline-dark" href="#cases">
                    <span>導入事例8社を見る</span>
                  </a>
                </div>
                <div className="cp-hero-subrow">
                  <span className="cp-hero-reassurance">
                    初回30分無料・1営業日以内にご返信・しつこい営業なし
                  </span>
                  <Link className="cp-hero-sublink" href="/download/">
                    <FileText className="cp-inline-icon" aria-hidden="true" />
                    <span>サービス紹介資料を見る</span>
                  </Link>
                </div>
              </div>

              <HeroFlowDiagram />
            </div>

            {/* 実績数字サマリー帯（4指標・ご本人申告） */}
            <div className="cp-hero-metrics-wrap">
              <div className="cp-hero-metrics-grid">
                {CONCEPT_PREVIEW_HERO_METRICS.map((item) => (
                  <div key={item.label} className="cp-hero-metric-card">
                    <p className="cp-hero-metric-label">{item.label}</p>
                    <p className="cp-hero-metric-value">{item.beforeAfter}</p>
                    <p className="cp-hero-metric-detail">{item.detail}</p>
                    <p className="cp-hero-metric-industry">{item.industry}</p>
                  </div>
                ))}
              </div>
              <p className="cp-hero-metrics-note">
                ※上記はいずれも導入企業ご本人申告の事例実績です。効果は対象業務の範囲・現行体制により異なります。
              </p>
            </div>
          </div>
        </section>

        {/* 区切り3：支援内容・支える3つ＋安全設計の4基準 */}
        <section
          id="strengths"
          className="cp-screen cp-band-light"
          aria-labelledby="strengths-heading"
        >
          <div className="cp-wrap cp-band-inner">
            <div className="cp-section-head-split">
              <div>
                <p className="cp-section-eyebrow">SUPPORT PILLARS / 支援の3本柱</p>
                <h2 id="strengths-heading" className="cp-section-heading">
                  <span>本業を伸ばす</span>
                  <span>ための支援</span>
                </h2>
              </div>
              <p className="cp-section-lead">
                経営者の迷いを受け止め、どの仕事を変え、その先で何に力を使うかを一緒に設計します。助言や座学で終わらせず、現場で毎日回る仕組みまで組み込みます。
              </p>
            </div>

            <div className="cp-pillar-grid">
              <article className="cp-pillar-card">
                <span className="cp-pillar-num" aria-hidden="true">
                  01
                </span>
                <p className="cp-pillar-voice-cue">
                  「何から始めればいいか分からない……」への答え
                </p>
                <h3>売上と利益に効く仕事から。</h3>
                <p className="cp-pillar-desc">
                  事業会社で業務を回し、直してきました。御社の仕事を伺い、売上と利益に効く業務を見極めます。
                </p>
              </article>

              <article className="cp-pillar-card">
                <span className="cp-pillar-num" aria-hidden="true">
                  02
                </span>
                <p className="cp-pillar-voice-cue">
                  「現場の業務は1つも変わっていない…」への答え
                </p>
                <h3>
                  <span>AIを教える。</span>
                  <span>御社の仕事に実装する。</span>
                </h3>
                <p className="cp-pillar-desc">
                  AIを現場の仕事に組み込み、外注費と手作業を減らして、本業に時間とお金を回します。
                </p>
              </article>

              <article className="cp-pillar-card">
                <span className="cp-pillar-num" aria-hidden="true">
                  03
                </span>
                <p className="cp-pillar-voice-cue">
                  「社員を一人採用する前に」への答え
                </p>
                <h3>
                  <span>御社の専門性を、</span>
                  <span>より多く、よりよく、より広く届ける。</span>
                </h3>
                <p className="cp-pillar-desc">
                  日々の実務にAIを組み込み、仕事の質を高め、受けられる仕事を広げる土台を整えます。
                </p>
              </article>
            </div>

            {/* 安全設計・確認承認・自走定着の4基準 */}
            <div className="cp-safety-box">
              <div className="cp-safety-head">
                <div className="cp-safety-title-wrap">
                  <ShieldCheck className="cp-safety-icon" aria-hidden="true" />
                  <h3 className="cp-safety-heading">
                    実務データを安心して扱うための4つの標準設計
                  </h3>
                </div>
                <Link href="/reason/" className="cp-inline-link">
                  <span>市場比較表・安全設計の詳細を見る</span>
                  <ArrowUpRight className="cp-inline-icon" aria-hidden="true" />
                </Link>
              </div>
              <div className="cp-safety-grid">
                {CONCEPT_PREVIEW_SAFETY_STANDARDS.map((std) => (
                  <div key={std.number} className="cp-safety-item">
                    <span className="cp-safety-num">{std.number}</span>
                    <h4>{std.title}</h4>
                    <p>{std.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 区切り4：対象となる企業・現場の3つの壁 */}
        <section
          id="audience"
          className="cp-screen cp-band-tint"
          aria-labelledby="audience-heading"
        >
          <div className="cp-wrap cp-band-inner">
            <div className="cp-section-head-split">
              <div>
                <p className="cp-section-eyebrow">TARGET &amp; CHALLENGES / 対象となる企業</p>
                <h2 id="audience-heading" className="cp-section-heading">
                  <span>本業を伸ばしたい</span>
                  <span>中小企業の経営者へ。</span>
                </h2>
              </div>
              <p className="cp-section-lead">
                ツール契約や単発研修だけでは現場の手順は変わりません。ご相談の多くは、中小企業の現場でよく起きる次の3つの壁から始まります。
              </p>
            </div>

            <div className="cp-barriers-grid">
              {CONCEPT_PREVIEW_AUDIENCE_BARRIERS.map((barrier) => (
                <article key={barrier.number} className="cp-barrier-card">
                  <div className="cp-barrier-top">
                    <span className="cp-barrier-num">WALL {barrier.number}</span>
                    <span className="cp-barrier-tag">{barrier.tag}</span>
                  </div>
                  <h3>{barrier.title}</h3>
                  <p>{barrier.description}</p>
                </article>
              ))}
            </div>

            <aside className="cp-audience-banner" aria-label="AIの右腕のご案内">
              <div className="cp-audience-banner-copy">
                <p className="cp-closing-brand">AIの右腕</p>
                <p className="cp-closing-title">
                  次の事業に、時間とお金を回す。
                </p>
                <p className="cp-closing-sub">
                  本業を伸ばす経営者の隣で、優先業務の見極めから実装・現場定着まで手を動かして伴走します。
                </p>
              </div>
              <div className="cp-audience-banner-actions">
                <a className="cp-cta-button" href="#cases">
                  <span>導入事例8社を見る</span>
                  <ArrowRight className="cp-arrow-icon" aria-hidden="true" />
                </a>
                <a className="cp-btn-outline-dark" href="#process">
                  <span>支援の進め方を見る</span>
                </a>
              </div>
            </aside>
          </div>
        </section>

        {/* 区切り5：導入事例・お客様の声（8社：実名3社＋公開確認中伏せ字5社） */}
        <section
          id="cases"
          className="cp-screen cp-band-light"
          aria-labelledby="cases-heading"
        >
          <div className="cp-wrap cp-band-inner">
            <div className="cp-section-head-split">
              <div>
                <p className="cp-section-eyebrow">CASE STUDIES / 導入事例・お客様の声（全8社）</p>
                <h2 id="cases-heading" className="cp-section-heading">
                  <span>実際に業務を組み替えた、</span>
                  <span>8社の導入事例</span>
                </h2>
              </div>
              <p className="cp-section-lead">
                導入前の困りごと、当社が作った実物、導入後の変化をご本人の言葉とあわせてまとめました。実名掲出の3社に加え、公開確認中の5社は業種・規模表記で掲載しています。
              </p>
            </div>

            {/* 実名掲出 3社 */}
            <div className="cp-cases-tier">
              <div className="cp-cases-tier-head">
                <h3 className="cp-cases-tier-title">実名掲載の導入事例（3社）</h3>
                <p className="cp-cases-tier-note">
                  公開インタビュー・公式LP掲載実績・ご本人体験記に基づく事例です（数値はいずれもご本人申告）。
                </p>
              </div>
              <div className="cp-cases-featured-stack">
                {CONCEPT_PREVIEW_NAMED_CASES.map((item) => (
                  <FeaturedCaseCard key={item.id} item={item} />
                ))}
              </div>
            </div>

            {/* 公開確認中 5社（業種表記） */}
            <div className="cp-cases-tier cp-cases-tier-anon">
              <div className="cp-cases-tier-head">
                <h3 className="cp-cases-tier-title">
                  公開確認中の導入事例（5社・業種表記）
                </h3>
                <p className="cp-cases-tier-note">
                  ※以下の5社は社名・お名前を公開確認中のため業種・規模表記としています。記載の業務内容・変化はいずれも導入企業ご本人の発言・申告に基づきます。
                </p>
              </div>

              <div className="cp-cases-featured-stack">
                <FeaturedCaseCard item={featuredAnonymizedCase} />
              </div>

              <div className="cp-cases-compact-grid">
                {gridAnonymizedCases.map((item) => (
                  <CompactCaseCard key={item.id} item={item} />
                ))}
              </div>
            </div>

            <div className="cp-section-foot-strip">
              <p>
                実際のご支援内容は、各社の業務フロー・既存ツール・優先順位に合わせて初回ヒアリングで設計します。
              </p>
              <a className="cp-inline-link" href="#contact">
                <span>自社の業務で相談してみる</span>
                <ArrowRight className="cp-inline-icon" aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>

        {/* 区切り6：支援の進め方（4ステップ） */}
        <section
          id="process"
          className="cp-screen cp-band-tint"
          aria-labelledby="process-heading"
        >
          <div className="cp-wrap cp-band-inner">
            <div className="cp-section-head-split">
              <div>
                <p className="cp-section-eyebrow">PROCESS / ご相談から定着まで</p>
                <h2 id="process-heading" className="cp-section-heading">
                  支援の進め方
                </h2>
              </div>
              <p className="cp-section-lead">
                初回30分の無料相談から、社内で使い続けられる状態まで。各段階で、次に進む前に経営者が確かめられることを明確にします。
              </p>
            </div>

            <div className="cp-process-board">
              <div className="cp-process-colheads" aria-hidden="true">
                <span>段階</span>
                <span>進めること</span>
                <span className="cp-process-colhead-verify">
                  経営者が確かめられること
                </span>
              </div>

              <ol className="cp-process-timeline">
                <li className="cp-process-step">
                  <div className="cp-process-rail" aria-hidden="true">
                    <span className="cp-process-dot" />
                    <span className="cp-process-num">01</span>
                  </div>
                  <div className="cp-process-main">
                    <span className="cp-process-tag">初回30分無料</span>
                    <h3 className="cp-process-title">いまの仕事を話す</h3>
                    <p className="cp-process-desc">
                      普段の業務や資料をもとに、現場の困りごとと変えたい業務の候補を整理します。
                    </p>
                  </div>
                  <div className="cp-process-verify">
                    <p className="cp-process-verify-label">
                      経営者が確かめられること
                    </p>
                    <p className="cp-process-verify-text">
                      どの場面に手作業や外注が集中し、何を変えたいかの全体像。
                    </p>
                  </div>
                </li>

                <li className="cp-process-step">
                  <div className="cp-process-rail" aria-hidden="true">
                    <span className="cp-process-dot" />
                    <span className="cp-process-num">02</span>
                  </div>
                  <div className="cp-process-main">
                    <span className="cp-process-tag">優先順位と判断境界</span>
                    <h3 className="cp-process-title">先に変える仕事を決める</h3>
                    <p className="cp-process-desc">
                      売上・利益につながる業務を絞り込み、AIに任せる工程と人の判断箇所を揃えます。
                    </p>
                  </div>
                  <div className="cp-process-verify">
                    <p className="cp-process-verify-label">
                      経営者が確かめられること
                    </p>
                    <p className="cp-process-verify-text">
                      最初に着手する業務の優先順と、AIに任せる範囲・人が確認する境界。
                    </p>
                  </div>
                </li>

                <li className="cp-process-step">
                  <div className="cp-process-rail" aria-hidden="true">
                    <span className="cp-process-dot" />
                    <span className="cp-process-num">03</span>
                  </div>
                  <div className="cp-process-main">
                    <span className="cp-process-tag">人の確認承認・安全設計つき</span>
                    <h3 className="cp-process-title">いつもの業務で試す</h3>
                    <p className="cp-process-desc">
                      学習オフ設定と確認承認ルールを整えたうえで御社の現場の仕事にAIを組み込み、日々の実務で動かしながら使いやすさを調整します。
                    </p>
                  </div>
                  <div className="cp-process-verify">
                    <p className="cp-process-verify-label">
                      経営者が確かめられること
                    </p>
                    <p className="cp-process-verify-text">
                      実際の仕事でどこまで使え、どこを直せばよいか。
                    </p>
                  </div>
                </li>

                <li className="cp-process-step">
                  <div className="cp-process-rail" aria-hidden="true">
                    <span className="cp-process-dot" />
                    <span className="cp-process-num">04</span>
                  </div>
                  <div className="cp-process-main">
                    <span className="cp-process-tag">手順書・社内自走</span>
                    <h3 className="cp-process-title">
                      自社で使い続けられる形にする
                    </h3>
                    <p className="cp-process-desc">
                      日々の使い方と確認箇所を社内の手順書として整え、現場で回し続けられる形にします。
                    </p>
                  </div>
                  <div className="cp-process-verify">
                    <p className="cp-process-verify-label">
                      経営者が確かめられること
                    </p>
                    <p className="cp-process-verify-text">
                      特定の人に頼らず、社内に残る使い方と確認ルールで自走できる状態。
                    </p>
                  </div>
                </li>
              </ol>
            </div>
          </div>
        </section>

        {/* 区切り7A：提供サービス（AIの右腕3領域）＋WorkAsHobbyの他事業 */}
        <section
          id="services"
          className="cp-screen cp-band-light"
          aria-labelledby="services-heading"
        >
          <div className="cp-wrap cp-band-inner">
            <div className="cp-section-head-split">
              <div>
                <p className="cp-section-eyebrow">SERVICES / 提供サービス</p>
                <h2 id="services-heading" className="cp-section-heading">
                  <span>提供サービスと、</span>
                  <span>WorkAsHobbyの事業領域</span>
                </h2>
              </div>
              <div className="cp-section-lead-col">
                <p className="cp-section-lead">
                  主軸である「AIの右腕」の3支援領域に加え、事業成長を支える営業組織づくり・人材マッチング・副業支援も展開しています。
                </p>
                <Link href="/service/" className="cp-inline-link">
                  <span>サービス一覧・詳細ページを見る</span>
                  <ArrowUpRight className="cp-inline-icon" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="cp-services-block">
              <h3 className="cp-subblock-title">AIの右腕｜3つの支援領域</h3>
              <div className="cp-services-grid">
                {CONCEPT_PREVIEW_SERVICE_DOMAINS.map((svc) => (
                  <article key={svc.number} className="cp-service-card">
                    <div className="cp-service-card-top">
                      <div className="cp-service-meta">
                        <span className="cp-service-tag">{svc.tag}</span>
                        <span className="cp-service-num">{svc.number}</span>
                      </div>
                      <h4>{svc.title}</h4>
                      <p className="cp-service-summary">{svc.summary}</p>
                      <ul className="cp-service-deliverables">
                        {svc.deliverables.map((d) => (
                          <li key={d}>
                            <CheckCircle2
                              className="cp-check-icon"
                              aria-hidden="true"
                            />
                            <span>{d}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <Link href={svc.href} className="cp-card-link">
                      <span>詳しく見る</span>
                      <ArrowRight className="cp-inline-icon" aria-hidden="true" />
                    </Link>
                  </article>
                ))}
              </div>
            </div>

            <div className="cp-other-biz-block">
              <div className="cp-other-biz-head">
                <h3 className="cp-subblock-title">WorkAsHobbyの他事業</h3>
                <p className="cp-other-biz-lead">
                  AI活用支援を主軸に、事業と人の次の一歩を支える3つの領域も展開しています。
                </p>
              </div>
              <div className="cp-other-biz-grid">
                {CONCEPT_PREVIEW_OTHER_BUSINESSES.map((biz) => (
                  <article key={biz.number} className="cp-other-biz-card">
                    <div className="cp-other-biz-meta">
                      <span className="cp-other-biz-num">{biz.number} / 04</span>
                      <span className="cp-other-biz-target">{biz.target}</span>
                    </div>
                    <h4>{biz.title}</h4>
                    <p>{biz.summary}</p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 区切り7B：標準料金プラン（現行本番準拠） */}
        <section
          id="plans"
          className="cp-screen cp-band-tint"
          aria-labelledby="plans-heading"
        >
          <div className="cp-wrap cp-band-inner">
            <div className="cp-section-head-split">
              <div>
                <p className="cp-section-eyebrow">PRICING / 料金と支援プラン</p>
                <h2 id="plans-heading" className="cp-section-heading">
                  標準料金プラン
                </h2>
              </div>
              <p className="cp-section-lead">
                現場をどこまで一緒に進めるかに合わせて選べる月払い2プランと、初期費用免除の6か月一括・年間プランをご用意しています。
              </p>
            </div>

            <div className="cp-plans-group">
              <div className="cp-plans-group-head">
                <h3 className="cp-plans-group-title">月払いプラン</h3>
                <p className="cp-plans-group-note">
                  GMOサインで契約を締結した後、Stripeでお支払いいただきます。
                </p>
              </div>

              <div className="cp-monthly-grid">
                <article className="cp-plan-card">
                  <div className="cp-plan-card-head">
                    <div className="cp-plan-meta-row">
                      <span className="cp-plan-term-badge">
                        基本6か月・定例 月2回以上
                      </span>
                    </div>
                    <h4 className="cp-plan-name">スタンダードプラン</h4>
                    <p className="cp-plan-fit">
                      優先度の高い業務からAIの型をつくりたい企業向け
                    </p>
                  </div>

                  <div className="cp-plan-monthly-box">
                    <p className="cp-plan-price-label">月額（開始月から）</p>
                    <p className="cp-plan-price-main">
                      <span className="cp-plan-price-prefix">月</span>
                      <span className="cp-plan-price-num">165,000</span>
                      <span className="cp-plan-price-unit">円</span>
                      <span className="cp-plan-price-tax">（税込）</span>
                    </p>
                    <p className="cp-plan-price-sub">月 150,000円（税抜）</p>
                    <div className="cp-plan-setup-row">
                      <span className="cp-plan-setup-key">初期費用</span>
                      <span className="cp-plan-setup-val">
                        330,000円（税込）
                      </span>
                    </div>
                  </div>

                  <div className="cp-plan-initial">
                    <p className="cp-plan-initial-title">
                      申込み時のお支払い（署名日で2通り）
                    </p>
                    <div className="cp-plan-initial-grid">
                      <div className="cp-plan-initial-case">
                        <div className="cp-plan-initial-case-head">
                          <span className="cp-plan-initial-date">
                            署名日が1日〜15日（当月1日開始）
                          </span>
                          <span className="cp-plan-initial-amount">
                            495,000<span>円（税込）</span>
                          </span>
                        </div>
                        <p className="cp-plan-initial-detail">
                          初期費用 330,000円＋初月 165,000円
                        </p>
                      </div>
                      <div className="cp-plan-initial-case">
                        <div className="cp-plan-initial-case-head">
                          <span className="cp-plan-initial-date">
                            署名日が16日〜月末（翌月1日開始）
                          </span>
                          <span className="cp-plan-initial-amount">
                            330,000<span>円（税込）</span>
                          </span>
                        </div>
                        <p className="cp-plan-initial-detail">
                          初期費用のみ。月額は翌月（開始月）から
                        </p>
                      </div>
                    </div>
                  </div>

                  <p className="cp-plan-support">
                    業務を整理し、AIを活用して1個以上の業務を型化します。
                  </p>
                </article>

                <article className="cp-plan-card cp-plan-card-pro">
                  <div className="cp-plan-card-head">
                    <div className="cp-plan-meta-row">
                      <span className="cp-plan-term-badge cp-plan-term-badge-pro">
                        基本6か月・定例 毎週
                      </span>
                    </div>
                    <h4 className="cp-plan-name">プロプラン</h4>
                    <p className="cp-plan-fit">
                      設計からワークフロー実装・現場定着まで密に進めたい企業向け
                    </p>
                  </div>

                  <div className="cp-plan-monthly-box">
                    <p className="cp-plan-price-label">月額（開始月から）</p>
                    <p className="cp-plan-price-main">
                      <span className="cp-plan-price-prefix">月</span>
                      <span className="cp-plan-price-num">330,000</span>
                      <span className="cp-plan-price-unit">円</span>
                      <span className="cp-plan-price-tax">（税込）</span>
                    </p>
                    <p className="cp-plan-price-sub">月 300,000円（税抜）</p>
                    <div className="cp-plan-setup-row">
                      <span className="cp-plan-setup-key">初期費用</span>
                      <span className="cp-plan-setup-val">
                        330,000円（税込）
                      </span>
                    </div>
                  </div>

                  <div className="cp-plan-initial">
                    <p className="cp-plan-initial-title">
                      申込み時のお支払い（署名日で2通り）
                    </p>
                    <div className="cp-plan-initial-grid">
                      <div className="cp-plan-initial-case">
                        <div className="cp-plan-initial-case-head">
                          <span className="cp-plan-initial-date">
                            署名日が1日〜15日（当月1日開始）
                          </span>
                          <span className="cp-plan-initial-amount">
                            660,000<span>円（税込）</span>
                          </span>
                        </div>
                        <p className="cp-plan-initial-detail">
                          初期費用 330,000円＋初月 330,000円
                        </p>
                      </div>
                      <div className="cp-plan-initial-case">
                        <div className="cp-plan-initial-case-head">
                          <span className="cp-plan-initial-date">
                            署名日が16日〜月末（翌月1日開始）
                          </span>
                          <span className="cp-plan-initial-amount">
                            330,000<span>円（税込）</span>
                          </span>
                        </div>
                        <p className="cp-plan-initial-detail">
                          初期費用のみ。月額は翌月（開始月）から
                        </p>
                      </div>
                    </div>
                  </div>

                  <p className="cp-plan-support">
                    業務へのAI活用を設計し、ワークフローの実装と現場への定着を支援します。
                  </p>
                </article>
              </div>

              <div className="cp-monthly-rules">
                <h4 className="cp-monthly-rules-title">月払いの共通条件</h4>
                <dl className="cp-monthly-rules-list">
                  <div className="cp-monthly-rule-row">
                    <dt>ご契約とお支払い</dt>
                    <dd>
                      GMOサインで契約を締結した後、Stripeでお支払いいただきます。銀行振込をご希望の場合は、当社が案内する期日までにお振込みください（月額は各月、当社が案内する期日まで）。
                    </dd>
                  </div>
                  <div className="cp-monthly-rule-row">
                    <dt>カード課金のタイミング</dt>
                    <dd>
                      毎月1日に、最初の決済で登録したカードへ課金されます（日割りなし）。
                    </dd>
                  </div>
                  <div className="cp-monthly-rule-row">
                    <dt>契約開始日と支援開始</dt>
                    <dd>
                      署名日が1日〜15日の場合は当月1日、16日〜月末の場合は翌月1日が契約開始日となり、月額は開始月から発生します。実際の支援は、契約締結と入金・決済の確認後に開始します。
                    </dd>
                  </div>
                </dl>
              </div>
            </div>

            <div className="cp-plans-group">
              <div className="cp-plans-group-head">
                <h3 className="cp-plans-group-title">一括払い・年間プラン</h3>
                <p className="cp-plans-group-note">
                  一括払い・年間プランはいずれも銀行振込でのお支払いとなります。
                </p>
              </div>

              <div className="cp-alt-plans-panel">
                <div className="cp-alt-plans-grid">
                  <article className="cp-alt-plan">
                    <div className="cp-alt-plan-head">
                      <span className="cp-alt-plan-badge cp-alt-plan-badge-accent">
                        初期費用 330,000円免除
                      </span>
                      <h4 className="cp-alt-plan-title">6か月一括</h4>
                    </div>
                    <div className="cp-alt-price-rows">
                      <div className="cp-alt-price-row">
                        <span className="cp-alt-price-key">スタンダード</span>
                        <span className="cp-alt-price-val">
                          990,000<span>円（税込）</span>
                        </span>
                      </div>
                      <div className="cp-alt-price-row">
                        <span className="cp-alt-price-key">プロ</span>
                        <span className="cp-alt-price-val">
                          1,980,000<span>円（税込）</span>
                        </span>
                      </div>
                    </div>
                    <p className="cp-alt-plan-cond">
                      基本6か月・初期費用 330,000円免除・銀行振込
                    </p>
                    <p className="cp-alt-plan-desc">
                      スタンダード／プロの6か月分をまとめて銀行振込でお支払いいただくプランです。
                    </p>
                  </article>

                  <article className="cp-alt-plan">
                    <div className="cp-alt-plan-head">
                      <span className="cp-alt-plan-badge">
                        年間契約・初期費用0円
                      </span>
                      <h4 className="cp-alt-plan-title">ライトプラン</h4>
                    </div>
                    <div className="cp-alt-price-rows">
                      <div className="cp-alt-price-row">
                        <span className="cp-alt-price-key">年一括</span>
                        <span className="cp-alt-price-val">
                          660,000<span>円（税込）</span>
                        </span>
                      </div>
                    </div>
                    <p className="cp-alt-plan-cond">
                      初期費用0円・月1回30分・銀行振込
                    </p>
                    <p className="cp-alt-plan-desc">
                      社内に実装担当者がいる企業向け。打合せと相談を通じてAI導入・業務改善の進め方を助言します（実装作業はお客様側で実施）。
                    </p>
                  </article>

                  <article className="cp-alt-plan">
                    <div className="cp-alt-plan-head">
                      <span className="cp-alt-plan-badge">
                        初期支援後の継続向け
                      </span>
                      <h4 className="cp-alt-plan-title">年間AI相談</h4>
                    </div>
                    <div className="cp-alt-price-rows">
                      <div className="cp-alt-price-row">
                        <span className="cp-alt-price-key">ご対象</span>
                        <span className="cp-alt-plan-cond">
                          初期支援後の継続相談（ご担当者5名まで）
                        </span>
                      </div>
                    </div>
                    <p className="cp-alt-plan-cond">年一括・銀行振込</p>
                    <p className="cp-alt-plan-desc">
                      初期支援を終えたあと、現場での活用を続けながら相談できる継続プランです。
                    </p>
                  </article>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 区切り8：よくある質問（全6問・JSON-LD FAQPage と100%完全一致） */}
        <section
          id="faq"
          className="cp-screen cp-band-light"
          aria-labelledby="faq-heading"
        >
          <div className="cp-wrap cp-band-inner">
            <div className="cp-faq-layout">
              <div className="cp-faq-side">
                <p className="cp-section-eyebrow">FAQ / ご契約前の確認</p>
                <h2 id="faq-heading" className="cp-section-heading">
                  よくある質問
                </h2>
                <p className="cp-faq-side-lead">
                  ご相談・体制・セキュリティ・ご契約条件について、検討時によくいただくご質問をまとめました。
                </p>
              </div>

              <div className="cp-faq-list">
                {CONCEPT_PREVIEW_FAQS.map((item) => (
                  <article key={item.question} className="cp-faq-item">
                    <div className="cp-faq-q-row">
                      <span className="cp-faq-q-mark" aria-hidden="true">
                        Q
                      </span>
                      <h3 className="cp-faq-q">{item.question}</h3>
                    </div>
                    <p className="cp-faq-a">{item.answer}</p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 区切り9：実務コラム（土台 `/` と同じ実在記事3本） */}
        {articles.length > 0 ? (
          <section
            id="column"
            className="cp-screen cp-band-tint"
            aria-labelledby="column-heading"
          >
            <div className="cp-wrap cp-band-inner">
              <div className="cp-section-head-split">
                <div>
                  <p className="cp-section-eyebrow">COLUMN / 実務コラム</p>
                  <h2 id="column-heading" className="cp-section-heading">
                    AI導入・定着の実務コラム
                  </h2>
                </div>
                <div className="cp-section-lead-col">
                  <p className="cp-section-lead">
                    導入設計や判断境界の決め方、費用相場の見方など、検討に役立つ実務知見を発信しています。
                  </p>
                  <Link href="/column/" className="cp-inline-link">
                    <span>コラム一覧を見る</span>
                    <ArrowUpRight className="cp-inline-icon" aria-hidden="true" />
                  </Link>
                </div>
              </div>

              <div className="cp-column-grid">
                {articles.map((article) => (
                  <Link
                    key={article.slug}
                    href={`/column/${article.slug}/`}
                    className="cp-column-card"
                  >
                    <div className="cp-column-card-top">
                      <div className="cp-column-meta">
                        <span className="cp-column-category">
                          {article.category}
                        </span>
                        <span className="cp-column-date">
                          <Calendar
                            className="cp-inline-icon"
                            aria-hidden="true"
                          />
                          <time dateTime={article.published_at}>
                            {article.published_at}
                          </time>
                        </span>
                      </div>
                      <h3 className="cp-column-title">{article.title}</h3>
                      <p className="cp-column-lead">{article.lead}</p>
                    </div>
                    <span className="cp-card-link">
                      <span>記事を読む</span>
                      <ArrowRight className="cp-inline-icon" aria-hidden="true" />
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        ) : null}

        {/* 区切り10：末尾の会社紹介（株式会社WorkAsHobbyについて） */}
        <section
          id="company"
          className="cp-screen cp-band-light"
          aria-labelledby="company-heading"
        >
          <div className="cp-wrap cp-band-inner">
            <div className="cp-section-head-split">
              <div>
                <p className="cp-section-eyebrow">ABOUT US / 会社紹介</p>
                <h2
                  id="company-heading"
                  className="cp-section-heading cp-heading-inline-break"
                >
                  <span>{CONCEPT_PREVIEW_ORG_LEGAL_NAME}</span>
                  <span>について</span>
                </h2>
              </div>
              <div className="cp-section-lead-col">
                <p className="cp-section-lead">
                  東京都品川区西五反田を拠点に2023年創業。AI活用支援を主軸に、中堅・中小企業の業務設計から実装、現場への定着まで一貫して伴走しています。
                </p>
                <Link href="/company/" className="cp-inline-link">
                  <span>会社概要・代表プロフィール詳細を見る</span>
                  <ArrowUpRight className="cp-inline-icon" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="cp-company-top-grid">
              {/* 大切にしている3つの姿勢 */}
              <div className="cp-company-values-panel">
                <h3 className="cp-company-subhead">大切にしている3つの姿勢</h3>
                <div className="cp-company-values-list">
                  {cp.values.map((val) => (
                    <article key={val.number} className="cp-value-item">
                      <span className="cp-value-num">{val.number}</span>
                      <div className="cp-value-body">
                        <h4>{val.title}</h4>
                        <p>{val.body}</p>
                      </div>
                    </article>
                  ))}
                </div>
              </div>

              {/* 代表紹介カード */}
              <div className="cp-rep-card">
                <h3 className="cp-company-subhead">代表紹介</h3>
                <div className="cp-rep-profile-row">
                  {rep.photo_asset ? (
                    /* eslint-disable-next-line @next/next/no-img-element */
                    <img
                      src={assetUrl(rep.photo_asset)}
                      alt={`${rep.title} ${rep.name}`}
                      width={356}
                      height={356}
                      decoding="async"
                      className="cp-rep-photo"
                    />
                  ) : null}
                  <div className="cp-rep-identity">
                    <p className="cp-rep-org">{CONCEPT_PREVIEW_ORG_LEGAL_NAME}</p>
                    <p className="cp-rep-name">
                      {rep.title} {rep.name}
                    </p>
                    {rep.english_name ? (
                      <p className="cp-rep-en">{rep.english_name}</p>
                    ) : null}
                    <p className="cp-rep-founded">2023年創業</p>
                  </div>
                </div>
                <p className="cp-rep-bio">
                  大手企業からスタートアップまでパートナー営業・新規事業開発・事業オペレーションに従事し、2023年にWorkAsHobbyを創業。普段お使いの業務ツールと元資料を起点に、社外送信や契約の最終判断は必ず人が確認する安全設計を徹底し、担当者が自走できる仕組みまで伴走しています。
                </p>
                <div className="cp-rep-links">
                  <Link href="/company/" className="cp-inline-link">
                    <span>代表経歴・会社詳細を見る</span>
                    <ArrowRight className="cp-inline-icon" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>

            {/* 企業情報テーブル */}
            <div className="cp-company-info-card">
              <h3 className="cp-company-subhead">企業情報</h3>
              <dl className="cp-company-dl">
                <div className="cp-company-dl-row">
                  <dt>会社名</dt>
                  <dd>
                    {CONCEPT_PREVIEW_ORG_LEGAL_NAME}（{cp.brand_name}）
                  </dd>
                </div>
                <div className="cp-company-dl-row">
                  <dt>代表者</dt>
                  <dd>
                    {rep.title} {rep.name}
                  </dd>
                </div>
                <div className="cp-company-dl-row">
                  <dt>創業</dt>
                  <dd>2023年創業</dd>
                </div>
                <div className="cp-company-dl-row">
                  <dt>所在地</dt>
                  <dd>
                    〒{cp.headquarters.postal_code}{" "}
                    {cp.headquarters.address_display}
                  </dd>
                </div>
                <div className="cp-company-dl-row">
                  <dt>事業内容</dt>
                  <dd>
                    AI活用支援（主事業：AI業務実装支援・AIエージェント構築・社内定着支援）／営業組織構築・研修／副業人材マッチング・BPO／副業支援プログラム
                  </dd>
                </div>
                <div className="cp-company-dl-row">
                  <dt>対応エリア</dt>
                  <dd>東京都内・首都圏の対面相談および全国オンライン対応</dd>
                </div>
                <div className="cp-company-dl-row">
                  <dt>窓口・ご案内</dt>
                  <dd className="cp-company-dd-links">
                    <Link href="/contact/" className="cp-inline-link">
                      無料相談フォーム
                    </Link>
                    <Link href="/download/" className="cp-inline-link">
                      サービス紹介資料
                    </Link>
                    <Link href="/company/" className="cp-inline-link">
                      会社概要ページ
                    </Link>
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </section>

        {/* 区切り11A：申込み・相談への導線 */}
        <section
          id="contact"
          className="cp-screen cp-contact-screen"
          aria-labelledby="contact-heading"
        >
          <div className="cp-wrap cp-contact">
            <div className="cp-contact-top">
              <div className="cp-contact-copy">
                <p className="cp-contact-cue">
                  <span className="cp-contact-cue-rule" aria-hidden="true" />
                  <span>「これ、AIでできない？」</span>
                </p>
                <h2 id="contact-heading" className="cp-contact-heading">
                  その仕事から、本業を伸ばす。
                </h2>
                <p className="cp-contact-lead">
                  変えたい仕事をお聞かせください。売上や利益につながる業務から、どこにAIを組み込むかを整理します。
                </p>
                <ul className="cp-contact-reassurance-list">
                  <li>初回30分無料</li>
                  <li>1営業日以内にご返信</li>
                  <li>しつこい営業なし</li>
                </ul>
              </div>

              <div className="cp-contact-action-card">
                <a
                  className="cp-contact-primary-cta"
                  href={CONCEPT_PREVIEW_OFFICIAL_LINKS.contact}
                >
                  <span>AI活用について相談する</span>
                  <ArrowRight className="cp-arrow-icon" aria-hidden="true" />
                </a>
                <Link className="cp-contact-doc-cta" href="/download/">
                  <FileText className="cp-inline-icon" aria-hidden="true" />
                  <span>サービス紹介資料を見る</span>
                </Link>
                <p className="cp-contact-note">
                  相談ボタンから公式のお問い合わせページ（workashobby.com）が開きます。サイト内の
                  <Link href="/contact/" className="cp-contact-inline-link">
                    無料相談フォーム
                  </Link>
                  もご利用いただけます。
                </p>
              </div>
            </div>

            <section
              id="application-flow"
              className="cp-contact-flow"
              aria-labelledby="application-flow-heading"
            >
              <div className="cp-contact-flow-head">
                <p className="cp-contact-flow-eyebrow">ご相談から開始まで</p>
                <h3
                  id="application-flow-heading"
                  className="cp-contact-flow-heading"
                >
                  申込みの流れ
                </h3>
              </div>

              <ol className="cp-contact-steps">
                <li className="cp-contact-step">
                  <span className="cp-contact-step-num" aria-hidden="true">
                    01
                  </span>
                  <h4 className="cp-contact-step-title">ご相談</h4>
                  <p className="cp-contact-step-desc">
                    公式のお問い合わせページから、いま変えたい業務や課題をお知らせください。
                  </p>
                </li>

                <li className="cp-contact-step">
                  <span className="cp-contact-step-num" aria-hidden="true">
                    02
                  </span>
                  <h4 className="cp-contact-step-title">
                    対象業務とプランの整理
                  </h4>
                  <p className="cp-contact-step-desc">
                    お話を伺いながら、優先して取り組む業務と自社に合うプランを整理します。
                  </p>
                </li>

                <li className="cp-contact-step">
                  <span className="cp-contact-step-num" aria-hidden="true">
                    03
                  </span>
                  <h4 className="cp-contact-step-title">
                    ご契約（GMOサイン）・お支払い
                  </h4>
                  <p className="cp-contact-step-desc">
                    内容にご納得いただいたうえで、GMOサインで契約を締結し、お支払い後に支援を開始します。
                  </p>
                </li>
              </ol>
            </section>
          </div>
        </section>
      </main>

      {/* 区切り11B：充実フッター（土台 `/` と同等情報量） */}
      <footer className="cp-site-footer">
        <div className="cp-footer-accent-rule" aria-hidden="true" />
        <div className="cp-wrap cp-footer-main">
          <div className="cp-footer-grid">
            <div className="cp-footer-brand-col">
              <p className="cp-footer-brand-name">
                {cp.brand_name}
                <span className="cp-footer-brand-tag">AIの右腕</span>
              </p>
              <p className="cp-footer-tagline">{spec.header.logo_top_tagline}</p>
              <h2 className="cp-footer-about-heading">
                {CONCEPT_PREVIEW_ORG_LEGAL_NAME}について
              </h2>
              <p className="cp-footer-about-body">
                {CONCEPT_PREVIEW_ORG_DESCRIPTION}
              </p>
              <p className="cp-footer-address">
                〒{cp.headquarters.postal_code} {cp.headquarters.address_display}
              </p>
            </div>

            <nav className="cp-footer-nav-cols" aria-label="フッターサイトマップ">
              <div className="cp-footer-nav-col">
                <h3>サービス</h3>
                <ul>
                  <li>
                    <Link href="/service/">サービス一覧・標準料金</Link>
                  </li>
                  <li>
                    <Link href="/service/ai/">AI業務実装支援</Link>
                  </li>
                  <li>
                    <Link href="/service/ai-agent/">
                      AIエージェント・業務自動化システム構築
                    </Link>
                  </li>
                  <li>
                    <Link href="/service/ai-enablement/">
                      社内定着・実務スキル内製化支援
                    </Link>
                  </li>
                  <li>
                    <a href="#plans">AIの右腕 料金プラン</a>
                  </li>
                </ul>
              </div>

              <div className="cp-footer-nav-col">
                <h3>特徴・事例・コラム</h3>
                <ul>
                  <li>
                    <a href="#strengths">支援の3本柱・安全設計</a>
                  </li>
                  <li>
                    <a href="#cases">導入事例（全8社）</a>
                  </li>
                  <li>
                    <Link href="/reason/">選ばれる理由・市場比較</Link>
                  </li>
                  <li>
                    <Link href="/case/">支援モデル・対応業務例</Link>
                  </li>
                  <li>
                    <Link href="/column/">実務コラム一覧</Link>
                  </li>
                </ul>
              </div>

              <div className="cp-footer-nav-col">
                <h3>企業情報・窓口</h3>
                <ul>
                  <li>
                    <Link href="/company/">会社概要・代表プロフィール</Link>
                  </li>
                  <li>
                    <Link href="/download/">サービス紹介資料</Link>
                  </li>
                  <li>
                    <Link href="/contact/">無料相談・お問い合わせ</Link>
                  </li>
                  <li>
                    <Link href="/privacy/">プライバシーポリシー</Link>
                  </li>
                  <li>
                    <Link href="/legal/">特定商取引法に基づく表記</Link>
                  </li>
                  <li>
                    <Link href="/legal/terms/">利用規約</Link>
                  </li>
                  <li>
                    <a href={CONCEPT_PREVIEW_OFFICIAL_LINKS.legal}>
                      公式 特定商取引法に基づく表記
                    </a>
                  </li>
                  <li>
                    <a href={CONCEPT_PREVIEW_OFFICIAL_LINKS.privacy}>
                      公式 プライバシーポリシー
                    </a>
                  </li>
                </ul>
              </div>
            </nav>
          </div>

          <div className="cp-footer-bottom">
            <p className="cp-footer-copy">
              © 2026 {CONCEPT_PREVIEW_ORG_LEGAL_NAME}. All rights reserved.
            </p>
            <div className="cp-footer-bottom-links">
              <Link href={spec.forms.sales_partnership.url}>
                営業・協業・取材のご連絡（専用フォーム）
              </Link>
              <a href="#top">ページの先頭へ</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
