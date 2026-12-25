import { JsonLdScripts } from "@/components/json-ld";
import {
  CONCEPT_PREVIEW_FAQS,
  CONCEPT_PREVIEW_META,
  CONCEPT_PREVIEW_OFFICIAL_LINKS,
  CONCEPT_PREVIEW_PATH,
  conceptPreviewOrganizationJsonLd,
  conceptPreviewServiceJsonLd,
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

export default function ConceptPreviewPage() {
  const spec = getSiteSpec();

  // 表示・公開範囲と整合する構造化データのみ出力する:
  // - Organization / Service / FAQPage: 画面表示（法人名義・サービス「AIの右腕」・料金プラン・FAQ 4問）と1対1一致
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

      <header className="cp-header-band">
        <div className="cp-nav cp-wrap">
          <a className="cp-logo" href="#top" aria-label="WorkAsHobby ページの先頭">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={assetUrl(spec.company_profile.logo_asset)}
              alt="WorkAsHobby"
              width={904}
              height={243}
              decoding="async"
            />
          </a>
          <nav className="cp-menu" aria-label="ページ内の案内">
            <a href="#strengths">支援内容</a>
            <a href="#audience">対象となる企業</a>
            <a href="#process">支援の進め方</a>
            <a href="#plans">プラン</a>
            <a href="#cases">事例</a>
            <a href="#faq">よくある質問</a>
          </nav>
          <a className="cp-nav-cta" href="#contact">
            相談・申込み
          </a>
        </div>
      </header>

      <main id="main-content">
        {/* Screen 1: Opening / Concept */}
        <div className="cp-screen cp-hero-screen">
          <section className="cp-hero cp-wrap" aria-labelledby="concept">
            <div className="cp-hero-copy">
              <p className="cp-brand">
                <span className="cp-brand-rule" aria-hidden="true" />
                <span>AIの右腕</span>
              </p>
              <h1 id="concept">
                <span>本業の業績と、</span>
                <span>利益構造を変える。</span>
              </h1>
              <p className="cp-hero-lead">
                売上と利益に効く仕事を選び、AIを御社の業務に組み込む。生まれた時間とお金を、本業を伸ばすために活かす支援です。
              </p>
              <div className="cp-hero-actions">
                <a className="cp-cta-button" href="#strengths">
                  <span>支援内容を見る</span>
                  <svg
                    className="cp-arrow-icon"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M5 12h14" />
                    <path d="m12 5 7 7-7 7" />
                  </svg>
                </a>
                <a className="cp-hero-sublink" href="#audience">
                  対象となる企業を見る
                </a>
              </div>
            </div>

            <figure
              className="cp-diagram-panel"
              aria-labelledby="diagram-title"
              aria-describedby="diagram-desc"
            >
              <figcaption id="diagram-title" className="cp-sr-only">
                AIの右腕 業務変革の流れ図解
              </figcaption>
              <p id="diagram-desc" className="cp-sr-only">
                経営者のひとこと「これ、AIでできない？」を起点に、散らばった仕事を見極め・実装・現場定着の一つの流れに組み替え、時間とお金が本業に回り売上・利益構造につながる仕組みを示しています。
              </p>

              <div className="cp-diagram-inner">
                <div className="cp-bubble-wrap">
                  <p className="cp-bubble-eyebrow">経営者のひとこと</p>
                  <blockquote className="cp-speech-bubble">
                    「これ、AIでできない？」
                  </blockquote>
                </div>

                <div className="cp-diagram-stage">
                  {/* Desktop flow convergence SVG (1:1 CSS scale at 1440px) */}
                  <svg
                    className="cp-diagram-svg cp-diagram-svg-pc"
                    viewBox="0 0 468 206"
                    role="img"
                    aria-labelledby="svg-pc-title svg-pc-desc"
                  >
                    <title id="svg-pc-title">
                      散らばった仕事が一つの流れへ組み替わる図解
                    </title>
                    <desc id="svg-pc-desc">
                      散らばった複数の仕事が合流点で一つの流れにまとまり、見極め、実装、現場定着を経て、時間とお金が本業に回る出口へつながる。
                    </desc>
                    <defs>
                      <linearGradient
                        id="flow-exit-pc"
                        x1="0%"
                        y1="0%"
                        x2="0%"
                        y2="100%"
                      >
                        <stop offset="0%" stopColor="#33B6DE" />
                        <stop offset="100%" stopColor="#C94D28" />
                      </linearGradient>
                      <marker
                        id="arrow-cyan-pc"
                        viewBox="0 0 10 10"
                        refX="8"
                        refY="5"
                        markerWidth="6"
                        markerHeight="6"
                        orient="auto"
                      >
                        <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="#33B6DE" />
                      </marker>
                      <marker
                        id="arrow-coral-pc"
                        viewBox="0 0 10 10"
                        refX="8"
                        refY="5"
                        markerWidth="7"
                        markerHeight="7"
                        orient="auto"
                      >
                        <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="#C94D28" />
                      </marker>
                    </defs>

                    <line
                      x1="61"
                      y1="2"
                      x2="61"
                      y2="24"
                      stroke="#33B6DE"
                      strokeWidth="1.8"
                      strokeDasharray="3 3"
                    />
                    <circle cx="61" cy="27" r="3" fill="#33B6DE" />

                    <text
                      x="6"
                      y="47"
                      fill="rgba(255,255,255,0.68)"
                      fontSize="12"
                      fontWeight="700"
                      fontFamily="var(--font-ja)"
                    >
                      散らばった仕事
                    </text>

                    <path
                      d="M 46 66 C 92 66, 114 96, 141 103"
                      fill="none"
                      stroke="rgba(255,255,255,0.34)"
                      strokeWidth="1.35"
                      strokeDasharray="3 3"
                    />
                    <path
                      d="M 102 82 C 122 82, 128 99, 141 104"
                      fill="none"
                      stroke="rgba(255,255,255,0.38)"
                      strokeWidth="1.35"
                      strokeDasharray="3 3"
                    />
                    <path
                      d="M 56 106 C 96 106, 116 106, 140 106"
                      fill="none"
                      stroke="rgba(255,255,255,0.42)"
                      strokeWidth="1.35"
                      strokeDasharray="3 3"
                    />
                    <path
                      d="M 104 128 C 124 128, 128 113, 141 108"
                      fill="none"
                      stroke="rgba(255,255,255,0.38)"
                      strokeWidth="1.35"
                      strokeDasharray="3 3"
                    />
                    <path
                      d="M 60 148 C 98 148, 116 117, 141 110"
                      fill="none"
                      stroke="rgba(255,255,255,0.34)"
                      strokeWidth="1.35"
                      strokeDasharray="3 3"
                    />

                    <rect
                      x="6"
                      y="59"
                      width="40"
                      height="14"
                      rx="4"
                      fill="rgba(255,255,255,0.06)"
                      stroke="rgba(255,255,255,0.32)"
                      strokeWidth="1"
                      strokeDasharray="3 2"
                    />
                    <rect
                      x="60"
                      y="75"
                      width="42"
                      height="14"
                      rx="4"
                      fill="rgba(255,255,255,0.08)"
                      stroke="rgba(255,255,255,0.36)"
                      strokeWidth="1"
                      strokeDasharray="3 2"
                    />
                    <rect
                      x="10"
                      y="99"
                      width="46"
                      height="14"
                      rx="4"
                      fill="rgba(255,255,255,0.07)"
                      stroke="rgba(255,255,255,0.36)"
                      strokeWidth="1"
                      strokeDasharray="3 2"
                    />
                    <rect
                      x="62"
                      y="121"
                      width="42"
                      height="14"
                      rx="4"
                      fill="rgba(255,255,255,0.08)"
                      stroke="rgba(255,255,255,0.34)"
                      strokeWidth="1"
                      strokeDasharray="3 2"
                    />
                    <rect
                      x="14"
                      y="141"
                      width="46"
                      height="14"
                      rx="4"
                      fill="rgba(255,255,255,0.06)"
                      stroke="rgba(255,255,255,0.30)"
                      strokeWidth="1"
                      strokeDasharray="3 2"
                    />

                    <circle
                      cx="146"
                      cy="106"
                      r="12"
                      fill="rgba(51,182,222,0.16)"
                    />
                    <circle cx="146" cy="106" r="5" fill="#33B6DE" />

                    <text
                      x="312"
                      y="64"
                      textAnchor="middle"
                      fill="#33B6DE"
                      fontSize="12"
                      fontWeight="700"
                      fontFamily="var(--font-ja)"
                    >
                      一つの流れに組み替える
                    </text>

                    <line
                      x1="152"
                      y1="106"
                      x2="170"
                      y2="106"
                      stroke="#33B6DE"
                      strokeWidth="2.4"
                      markerEnd="url(#arrow-cyan-pc)"
                    />

                    <rect
                      x="174"
                      y="84"
                      width="76"
                      height="44"
                      rx="22"
                      fill="#121213"
                      stroke="#33B6DE"
                      strokeWidth="1.8"
                    />
                    <text
                      x="212"
                      y="111"
                      textAnchor="middle"
                      fill="#FFFFFF"
                      fontSize="14"
                      fontWeight="700"
                      fontFamily="var(--font-ja)"
                    >
                      見極め
                    </text>

                    <line
                      x1="250"
                      y1="106"
                      x2="270"
                      y2="106"
                      stroke="#33B6DE"
                      strokeWidth="2.4"
                      markerEnd="url(#arrow-cyan-pc)"
                    />

                    <rect
                      x="274"
                      y="84"
                      width="66"
                      height="44"
                      rx="22"
                      fill="#121213"
                      stroke="#33B6DE"
                      strokeWidth="1.8"
                    />
                    <text
                      x="307"
                      y="111"
                      textAnchor="middle"
                      fill="#FFFFFF"
                      fontSize="14"
                      fontWeight="700"
                      fontFamily="var(--font-ja)"
                    >
                      実装
                    </text>

                    <line
                      x1="340"
                      y1="106"
                      x2="360"
                      y2="106"
                      stroke="#33B6DE"
                      strokeWidth="2.4"
                      markerEnd="url(#arrow-cyan-pc)"
                    />

                    <rect
                      x="364"
                      y="84"
                      width="98"
                      height="44"
                      rx="22"
                      fill="rgba(33,133,168,0.28)"
                      stroke="#33B6DE"
                      strokeWidth="2"
                    />
                    <text
                      x="413"
                      y="111"
                      textAnchor="middle"
                      fill="#FFFFFF"
                      fontSize="14"
                      fontWeight="700"
                      fontFamily="var(--font-ja)"
                    >
                      現場定着
                    </text>

                    <path
                      d="M 413 128 V 162 Q 413 174 401 174 H 246 Q 234 174 234 186 V 196"
                      fill="none"
                      stroke="url(#flow-exit-pc)"
                      strokeWidth="2.6"
                      strokeLinecap="round"
                      markerEnd="url(#arrow-coral-pc)"
                    />
                  </svg>

                  {/* Mobile vertical-convergence SVG (1:1 CSS scale at 390px) */}
                  <svg
                    className="cp-diagram-svg cp-diagram-svg-sp"
                    viewBox="0 0 314 252"
                    role="img"
                    aria-labelledby="svg-sp-title svg-sp-desc"
                  >
                    <title id="svg-sp-title">
                      散らばった仕事が一つの流れへ組み替わる図解
                    </title>
                    <desc id="svg-sp-desc">
                      散らばった複数の仕事が合流点で一つの流れにまとまり、見極め、実装、現場定着を経て、時間とお金が本業に回る出口へつながる。
                    </desc>
                    <defs>
                      <linearGradient
                        id="flow-exit-sp"
                        x1="0%"
                        y1="0%"
                        x2="0%"
                        y2="100%"
                      >
                        <stop offset="0%" stopColor="#33B6DE" />
                        <stop offset="100%" stopColor="#C94D28" />
                      </linearGradient>
                      <marker
                        id="arrow-cyan-sp"
                        viewBox="0 0 10 10"
                        refX="8"
                        refY="5"
                        markerWidth="6"
                        markerHeight="6"
                        orient="auto"
                      >
                        <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="#33B6DE" />
                      </marker>
                      <marker
                        id="arrow-coral-sp"
                        viewBox="0 0 10 10"
                        refX="8"
                        refY="5"
                        markerWidth="7"
                        markerHeight="7"
                        orient="auto"
                      >
                        <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="#C94D28" />
                      </marker>
                    </defs>

                    <line
                      x1="157"
                      y1="2"
                      x2="157"
                      y2="14"
                      stroke="#33B6DE"
                      strokeWidth="1.8"
                      strokeDasharray="3 3"
                    />
                    <circle cx="157" cy="17" r="2.8" fill="#33B6DE" />

                    <text
                      x="157"
                      y="34"
                      textAnchor="middle"
                      fill="rgba(255,255,255,0.68)"
                      fontSize="12"
                      fontWeight="700"
                      fontFamily="var(--font-ja)"
                    >
                      散らばった仕事
                    </text>

                    <path
                      d="M 38 56 C 38 86, 122 86, 151 105"
                      fill="none"
                      stroke="rgba(255,255,255,0.34)"
                      strokeWidth="1.35"
                      strokeDasharray="3 3"
                    />
                    <path
                      d="M 102 72 C 102 92, 134 94, 152 105"
                      fill="none"
                      stroke="rgba(255,255,255,0.38)"
                      strokeWidth="1.35"
                      strokeDasharray="3 3"
                    />
                    <path
                      d="M 157 56 V 102"
                      fill="none"
                      stroke="rgba(255,255,255,0.42)"
                      strokeWidth="1.35"
                      strokeDasharray="3 3"
                    />
                    <path
                      d="M 212 72 C 212 92, 180 94, 162 105"
                      fill="none"
                      stroke="rgba(255,255,255,0.38)"
                      strokeWidth="1.35"
                      strokeDasharray="3 3"
                    />
                    <path
                      d="M 276 56 C 276 86, 192 86, 163 105"
                      fill="none"
                      stroke="rgba(255,255,255,0.34)"
                      strokeWidth="1.35"
                      strokeDasharray="3 3"
                    />

                    <rect
                      x="16"
                      y="43"
                      width="44"
                      height="13"
                      rx="4"
                      fill="rgba(255,255,255,0.06)"
                      stroke="rgba(255,255,255,0.32)"
                      strokeWidth="1"
                      strokeDasharray="3 2"
                    />
                    <rect
                      x="78"
                      y="59"
                      width="48"
                      height="13"
                      rx="4"
                      fill="rgba(255,255,255,0.08)"
                      stroke="rgba(255,255,255,0.36)"
                      strokeWidth="1"
                      strokeDasharray="3 2"
                    />
                    <rect
                      x="135"
                      y="43"
                      width="44"
                      height="13"
                      rx="4"
                      fill="rgba(255,255,255,0.07)"
                      stroke="rgba(255,255,255,0.36)"
                      strokeWidth="1"
                      strokeDasharray="3 2"
                    />
                    <rect
                      x="188"
                      y="59"
                      width="48"
                      height="13"
                      rx="4"
                      fill="rgba(255,255,255,0.08)"
                      stroke="rgba(255,255,255,0.34)"
                      strokeWidth="1"
                      strokeDasharray="3 2"
                    />
                    <rect
                      x="254"
                      y="43"
                      width="44"
                      height="13"
                      rx="4"
                      fill="rgba(255,255,255,0.06)"
                      stroke="rgba(255,255,255,0.30)"
                      strokeWidth="1"
                      strokeDasharray="3 2"
                    />

                    <circle
                      cx="157"
                      cy="108"
                      r="11"
                      fill="rgba(51,182,222,0.16)"
                    />
                    <circle cx="157" cy="108" r="5" fill="#33B6DE" />

                    <line
                      x1="157"
                      y1="114"
                      x2="157"
                      y2="131"
                      stroke="#33B6DE"
                      strokeWidth="2.2"
                      markerEnd="url(#arrow-cyan-sp)"
                    />
                    <text
                      x="157"
                      y="149"
                      textAnchor="middle"
                      fill="#33B6DE"
                      fontSize="12"
                      fontWeight="700"
                      fontFamily="var(--font-ja)"
                    >
                      一つの流れに組み替える
                    </text>

                    <rect
                      x="8"
                      y="160"
                      width="76"
                      height="40"
                      rx="20"
                      fill="#121213"
                      stroke="#33B6DE"
                      strokeWidth="1.8"
                    />
                    <text
                      x="46"
                      y="185"
                      textAnchor="middle"
                      fill="#FFFFFF"
                      fontSize="14"
                      fontWeight="700"
                      fontFamily="var(--font-ja)"
                    >
                      見極め
                    </text>

                    <line
                      x1="84"
                      y1="180"
                      x2="104"
                      y2="180"
                      stroke="#33B6DE"
                      strokeWidth="2.2"
                      markerEnd="url(#arrow-cyan-sp)"
                    />

                    <rect
                      x="108"
                      y="160"
                      width="66"
                      height="40"
                      rx="20"
                      fill="#121213"
                      stroke="#33B6DE"
                      strokeWidth="1.8"
                    />
                    <text
                      x="141"
                      y="185"
                      textAnchor="middle"
                      fill="#FFFFFF"
                      fontSize="14"
                      fontWeight="700"
                      fontFamily="var(--font-ja)"
                    >
                      実装
                    </text>

                    <line
                      x1="174"
                      y1="180"
                      x2="194"
                      y2="180"
                      stroke="#33B6DE"
                      strokeWidth="2.2"
                      markerEnd="url(#arrow-cyan-sp)"
                    />

                    <rect
                      x="198"
                      y="160"
                      width="108"
                      height="40"
                      rx="20"
                      fill="rgba(33,133,168,0.28)"
                      stroke="#33B6DE"
                      strokeWidth="2"
                    />
                    <text
                      x="252"
                      y="185"
                      textAnchor="middle"
                      fill="#FFFFFF"
                      fontSize="14"
                      fontWeight="700"
                      fontFamily="var(--font-ja)"
                    >
                      現場定着
                    </text>

                    <path
                      d="M 252 200 V 214 Q 252 222 244 222 H 165 Q 157 222 157 230 V 243"
                      fill="none"
                      stroke="url(#flow-exit-sp)"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      markerEnd="url(#arrow-coral-sp)"
                    />
                  </svg>
                </div>

                <div className="cp-diagram-outcome">
                  <div className="cp-outcome-icon-box" aria-hidden="true">
                    <svg width="26" height="26" viewBox="0 0 28 28" fill="none">
                      <path
                        d="M 22.8 14 A 8.8 8.8 0 1 1 19.6 7.2"
                        stroke="#33B6DE"
                        strokeWidth="2"
                        strokeLinecap="round"
                      />
                      <path
                        d="M 19.8 3.8 L 20.6 7.8 L 16.6 8.3"
                        stroke="#33B6DE"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M 14 9.6 V 14.2 L 17.4 16.4"
                        stroke="#C94D28"
                        strokeWidth="2.1"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>
                  <div className="cp-outcome-body">
                    <p className="cp-outcome-main">時間とお金が、本業に回る</p>
                    <p className="cp-outcome-sub">
                      <svg
                        className="cp-outcome-sub-arrow"
                        width="14"
                        height="14"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.4"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path d="M5 12h14" />
                        <path d="m12 5 7 7-7 7" />
                      </svg>
                      <span>本業の売上・利益構造へつながる</span>
                    </p>
                  </div>
                </div>
              </div>
            </figure>
          </section>
        </div>

        {/* Screen 2: Three Support Pillars */}
        <section
          id="strengths"
          className="cp-screen cp-pillars-screen"
          aria-labelledby="strengths-heading"
        >
          <div className="cp-pillars cp-wrap">
            <div className="cp-pillars-side">
              <p className="cp-section-eyebrow">支援の3本柱</p>
              <h2 id="strengths-heading" className="cp-section-heading">
                <span>本業を伸ばす</span>
                <span>ための支援</span>
              </h2>
              <p className="cp-pillars-side-lead">
                経営者の迷いを受け止め、どの仕事を変え、その先で何に力を使うかを一緒に設計します。
              </p>
            </div>

            <div className="cp-pillar-list">
              <article className="cp-pillar">
                <b className="cp-pillar-marker" aria-hidden="true">
                  01
                </b>
                <div className="cp-pillar-body">
                  <p className="cp-pillar-voice-cue">
                    「何から始めればいいか分からない……」への答え
                  </p>
                  <h3>売上と利益に効く仕事から。</h3>
                  <p className="cp-pillar-desc">
                    事業会社で業務を回し、直してきました。御社の仕事を伺い、売上と利益に効く業務を見極めます。
                  </p>
                </div>
              </article>

              <article className="cp-pillar">
                <b className="cp-pillar-marker" aria-hidden="true">
                  02
                </b>
                <div className="cp-pillar-body">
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
                </div>
              </article>

              <article className="cp-pillar">
                <b className="cp-pillar-marker" aria-hidden="true">
                  03
                </b>
                <div className="cp-pillar-body">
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
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* Screen 3: Audience, Customer Voices & Closing */}
        <section
          id="audience"
          className="cp-screen cp-audience-screen"
          aria-labelledby="audience-heading"
        >
          <div className="cp-audience cp-wrap">
            <div className="cp-audience-head">
              <p className="cp-section-eyebrow">対象となる企業</p>
              <h2 id="audience-heading" className="cp-section-heading">
                <span>本業を伸ばしたい</span>
                <span>中小企業の経営者へ。</span>
              </h2>
            </div>

            <p className="cp-testimonial-label">お客様の声</p>
            <div className="cp-audience-grid">
              <div className="cp-testimonial-list">
                <figure className="cp-testimonial-card">
                  <blockquote className="cp-testimonial-quote">
                    「担当者の方自身も手を動かしていただける」
                  </blockquote>
                  <figcaption className="cp-testimonial-author">
                    <cite>店舗運営会社 経営者様</cite>
                  </figcaption>
                </figure>

                <figure className="cp-testimonial-card">
                  <blockquote className="cp-testimonial-quote">
                    「うちの会社のボトルネックとか課題の部分から汲み取って提案してくれる」
                  </blockquote>
                  <figcaption className="cp-testimonial-author">
                    <cite>SNSマーケティング支援会社 経営者様</cite>
                  </figcaption>
                </figure>
              </div>

              <aside className="cp-closing" aria-label="AIの右腕のご案内">
                <p className="cp-closing-brand">AIの右腕</p>
                <p className="cp-closing-title">
                  <span>次の事業に、</span>
                  <span>時間とお金を回す。</span>
                </p>
                <p className="cp-closing-sub">
                  本業を伸ばす経営者に、AIの右腕を。
                </p>
                <div className="cp-closing-links">
                  <a className="cp-closing-primary-link" href="#strengths">
                    <span>支援内容を確認する</span>
                    <svg
                      className="cp-arrow-icon"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={2}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M5 12h14" />
                      <path d="m12 5 7 7-7 7" />
                    </svg>
                  </a>
                  <a className="cp-closing-secondary-link" href="#process">
                    <span>支援の進め方を見る</span>
                    <svg
                      className="cp-arrow-icon"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={2}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M12 5v14" />
                      <path d="m19 12-7 7-7-7" />
                    </svg>
                  </a>
                  <a className="cp-closing-top-link" href="#top">
                    ページの先頭へ戻る
                  </a>
                </div>
              </aside>
            </div>
          </div>
        </section>

        {/* Screen 4: Support Process */}
        <section
          id="process"
          className="cp-screen cp-process-screen"
          aria-labelledby="process-heading"
        >
          <div className="cp-process cp-wrap">
            <div className="cp-process-head">
              <div>
                <p className="cp-section-eyebrow">ご相談から定着まで</p>
                <h2 id="process-heading" className="cp-section-heading">
                  支援の進め方
                </h2>
              </div>
              <p className="cp-process-lead">
                ご相談から、社内で使い続けるまで。各段階で、次に進む前に確かめることをお伝えします。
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
                    <h3 className="cp-process-title">いつもの業務で試す</h3>
                    <p className="cp-process-desc">
                      御社の現場の仕事にAIを組み込み、日々の実務で動かしながら使いやすさを調整します。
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
                    <h3 className="cp-process-title">
                      自社で使い続けられる形にする
                    </h3>
                    <p className="cp-process-desc">
                      日々の使い方と確認箇所を社内の手順として整え、現場で回し続けられる形にします。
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

            <div className="cp-process-foot">
              <p className="cp-process-foot-note">
                各段階で確認を挟みながら、御社の現場に合う形へ進めます。
              </p>
              <div className="cp-process-foot-links">
                <a className="cp-process-foot-link" href="#plans">
                  プランを見る
                </a>
                <a className="cp-process-foot-link" href="#strengths">
                  支援内容を見直す
                </a>
                <a className="cp-process-foot-top" href="#top">
                  ページの先頭へ戻る
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Screen 5: Plans & Pricing */}
        <section
          id="plans"
          className="cp-screen cp-plans-screen"
          aria-labelledby="plans-heading"
        >
          <div className="cp-plans cp-wrap">
            <div className="cp-plans-head">
              <div>
                <p className="cp-section-eyebrow">料金と支援プラン</p>
                <h2 id="plans-heading" className="cp-section-heading">
                  プラン
                </h2>
              </div>
              <p className="cp-plans-lead">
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
                      <span className="cp-plan-term-badge">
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

            <div className="cp-plans-foot">
              <p className="cp-plans-foot-note">
                お支払い方法や開始時期の詳細は、ご契約前にあらためてご案内します。
              </p>
              <div className="cp-plans-foot-links">
                <a className="cp-process-foot-link" href="#cases">
                  事例を見る
                </a>
                <a className="cp-process-foot-link" href="#process">
                  支援の進め方に戻る
                </a>
                <a className="cp-process-foot-link" href="#strengths">
                  支援内容を確認する
                </a>
                <a className="cp-process-foot-top" href="#top">
                  ページの先頭へ戻る
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Screen 6: Client Cases */}
        <section
          id="cases"
          className="cp-screen cp-cases-screen"
          aria-labelledby="cases-heading"
        >
          <div className="cp-cases cp-wrap">
            <div className="cp-cases-head">
              <div>
                <p className="cp-section-eyebrow">導入企業の事例</p>
                <h2 id="cases-heading" className="cp-section-heading">
                  事例
                </h2>
              </div>
              <p className="cp-cases-lead">
                実際に「AIの右腕」を導入いただいた企業様の事例です。どのような課題から始め、現場の仕組みをどう変えたかを、ご本人の声とあわせてまとめました。
              </p>
            </div>

            <div className="cp-cases-grid">
              <article className="cp-case-article">
                <div className="cp-case-header">
                  <div className="cp-case-meta">
                    <span className="cp-case-tag">導入事例</span>
                    <p className="cp-case-client">
                      店舗運営会社 経営者様
                    </p>
                  </div>
                  <h3 className="cp-case-title">
                    店舗の経営数字を、ダッシュボードに
                  </h3>
                </div>

                <dl className="cp-case-flow">
                  <div className="cp-case-flow-row">
                    <dt className="cp-case-flow-label">課題</dt>
                    <dd className="cp-case-flow-text">
                      店舗の売上など、経営に必要な数字の確認に時間がかかっていた。
                    </dd>
                  </div>
                  <div className="cp-case-flow-row">
                    <dt className="cp-case-flow-label cp-case-flow-label-solution">
                      仕組み
                    </dt>
                    <dd className="cp-case-flow-text">
                      売上などの経営数字を見られる、店舗の経営管理ダッシュボードを作成。
                    </dd>
                  </div>
                </dl>

                <figure className="cp-case-voice">
                  <p className="cp-case-voice-label">本人の声</p>
                  <p className="cp-case-voice-context">
                    ダッシュボード作成後の変化について、店舗運営会社の経営者はこう振り返ります。
                  </p>
                  <blockquote className="cp-case-quote">
                    「時間的な工数がまず減ったなと思っています」
                  </blockquote>
                  <figcaption className="cp-case-voice-author">
                    <cite>店舗運営会社 経営者様</cite>
                  </figcaption>
                </figure>
              </article>

              <article className="cp-case-article">
                <div className="cp-case-header">
                  <div className="cp-case-meta">
                    <span className="cp-case-tag">導入事例</span>
                    <p className="cp-case-client">
                      SNSマーケティング支援会社 経営者様
                    </p>
                  </div>
                  <h3 className="cp-case-title">
                    営業まわりの外注体制を見直す
                  </h3>
                </div>

                <dl className="cp-case-flow">
                  <div className="cp-case-flow-row">
                    <dt className="cp-case-flow-label">課題</dt>
                    <dd className="cp-case-flow-text">
                      営業まわりの仕事を外注しており、固定費がかかっていた。
                    </dd>
                  </div>
                  <div className="cp-case-flow-row">
                    <dt className="cp-case-flow-label cp-case-flow-label-solution">
                      仕組み
                    </dt>
                    <dd className="cp-case-flow-text">
                      集客・営業・顧客対応を一つずつ見直し、営業まわりの業務にAIを取り入れた。
                    </dd>
                  </div>
                </dl>

                <figure className="cp-case-voice">
                  <p className="cp-case-voice-label">本人の声</p>
                  <p className="cp-case-voice-context">
                    外注にかかる固定費が減ったとSNSマーケティング支援会社の経営者は振り返ります。
                  </p>
                  <blockquote className="cp-case-quote">
                    「そこのところはすごい大きかったです」
                  </blockquote>
                  <figcaption className="cp-case-voice-author">
                    <cite>SNSマーケティング支援会社 経営者様</cite>
                  </figcaption>
                </figure>
              </article>
            </div>

            <div className="cp-cases-foot">
              <p className="cp-cases-foot-note">
                実際のご支援内容は、各社の業務内容や優先順位に合わせて設計します。
              </p>
              <div className="cp-cases-foot-links">
                <a className="cp-process-foot-link" href="#faq">
                  よくある質問を見る
                </a>
                <a className="cp-process-foot-link" href="#plans">
                  プランを確認する
                </a>
                <a className="cp-process-foot-link" href="#process">
                  支援の進め方を見る
                </a>
                <a className="cp-process-foot-top" href="#top">
                  ページの先頭へ戻る
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Screen 7: Frequently Asked Questions (single source of truth with FAQPage JSON-LD) */}
        <section
          id="faq"
          className="cp-screen cp-faq-screen"
          aria-labelledby="faq-heading"
        >
          <div className="cp-faq cp-wrap">
            <div className="cp-faq-layout">
              <div className="cp-faq-side">
                <p className="cp-section-eyebrow">ご契約前の確認</p>
                <h2 id="faq-heading" className="cp-section-heading">
                  よくある質問
                </h2>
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

            <div className="cp-faq-foot">
              <a className="cp-process-foot-link" href="#contact">
                相談・申込みへ進む
              </a>
              <a className="cp-process-foot-link" href="#plans">
                プランを確認する
              </a>
              <a className="cp-process-foot-link" href="#cases">
                事例を見直す
              </a>
              <a className="cp-process-foot-top" href="#top">
                ページの先頭へ戻る
              </a>
            </div>
          </div>
        </section>

        {/* Screen 8: Final Contact CTA & Application Flow */}
        <section
          id="contact"
          className="cp-screen cp-contact-screen"
          aria-labelledby="contact-heading"
        >
          <div className="cp-contact cp-wrap">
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
              </div>

              <div className="cp-contact-action-card">
                <a
                  className="cp-contact-primary-cta"
                  href={CONCEPT_PREVIEW_OFFICIAL_LINKS.contact}
                >
                  <span>AI活用について相談する</span>
                  <svg
                    className="cp-arrow-icon"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M5 12h14" />
                    <path d="m12 5 7 7-7 7" />
                  </svg>
                </a>
                <p className="cp-contact-note">
                  公式のお問い合わせページが開きます。
                </p>
                <a className="cp-contact-secondary-cta" href="#application-flow">
                  <span>申込みの流れを見る</span>
                  <svg
                    className="cp-arrow-icon"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M12 5v14" />
                    <path d="m19 12-7 7-7-7" />
                  </svg>
                </a>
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

              <div className="cp-contact-aux">
                <a className="cp-contact-aux-link" href="#plans">
                  プランを確認する
                </a>
                <a className="cp-contact-aux-link" href="#faq">
                  よくある質問に戻る
                </a>
                <a className="cp-contact-aux-link" href="#top">
                  ページの先頭へ戻る
                </a>
              </div>
            </section>
          </div>
        </section>
      </main>

      <footer className="cp-site-footer">
        <div className="cp-site-footer-inner cp-wrap">
          <div className="cp-site-footer-brand">
            <p className="cp-site-footer-company">株式会社Work As Hobby</p>
            <p className="cp-site-footer-service">AIの右腕</p>
          </div>
          <nav className="cp-site-footer-links" aria-label="法務情報とページ案内">
            <a href={CONCEPT_PREVIEW_OFFICIAL_LINKS.legal}>
              特定商取引法に基づく表記
            </a>
            <a href={CONCEPT_PREVIEW_OFFICIAL_LINKS.privacy}>
              プライバシーポリシー
            </a>
            <a href="#top">ページの先頭へ</a>
          </nav>
        </div>
      </footer>
    </div>
  );
}
