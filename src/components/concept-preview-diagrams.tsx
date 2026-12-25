import type { CaseDiagramKey } from "@/lib/concept-preview-data";

export function HeroFlowDiagram() {
  return (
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
          <p className="cp-bubble-eyebrow">経営者のひとことから始まる</p>
          <blockquote className="cp-speech-bubble">
            「これ、AIでできない？」
          </blockquote>
        </div>

        <div className="cp-diagram-stage">
          {/* Desktop flow convergence SVG */}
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
              fill="rgba(255,255,255,0.72)"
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
              stroke="rgba(255,255,255,0.34)"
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
              stroke="rgba(255,255,255,0.38)"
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
              stroke="rgba(255,255,255,0.38)"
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
              stroke="rgba(255,255,255,0.36)"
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
              stroke="rgba(255,255,255,0.32)"
              strokeWidth="1"
              strokeDasharray="3 2"
            />

            <circle cx="146" cy="106" r="12" fill="rgba(51,182,222,0.18)" />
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

          {/* Mobile vertical-convergence SVG */}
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
              fill="rgba(255,255,255,0.72)"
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
              stroke="rgba(255,255,255,0.34)"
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
              stroke="rgba(255,255,255,0.38)"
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
              stroke="rgba(255,255,255,0.38)"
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
              stroke="rgba(255,255,255,0.36)"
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
              stroke="rgba(255,255,255,0.32)"
              strokeWidth="1"
              strokeDasharray="3 2"
            />

            <circle cx="157" cy="108" r="11" fill="rgba(51,182,222,0.18)" />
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
  );
}

export function CaseSystemDiagram({
  diagramKey,
}: {
  readonly diagramKey: CaseDiagramKey;
}) {
  if (diagramKey === "sales-automation") {
    return (
      <svg
        className="cp-case-svg"
        viewBox="0 0 460 284"
        role="img"
        aria-labelledby="diag-sales-title diag-sales-desc"
      >
        <title id="diag-sales-title">
          営業リスト管理とフォーム送信半自動化フローのイメージ図
        </title>
        <desc id="diag-sales-desc">
          営業リスト収集から重複除外・条件整理、人の確認を挟むフォーム送信準備、運用結果の確認までを一貫化する抽象構成図。
        </desc>
        <rect x="0" y="0" width="460" height="284" rx="14" fill="#14161A" />
        <rect
          x="1"
          y="1"
          width="458"
          height="282"
          rx="13"
          fill="none"
          stroke="rgba(255,255,255,0.12)"
        />
        {/* Window top bar */}
        <rect x="0" y="0" width="460" height="36" rx="14" fill="#1C1F26" />
        <rect x="0" y="22" width="460" height="14" fill="#1C1F26" />
        <circle cx="18" cy="18" r="4" fill="#525866" />
        <circle cx="32" cy="18" r="4" fill="#525866" />
        <circle cx="46" cy="18" r="4" fill="#525866" />
        <text
          x="64"
          y="22"
          fill="rgba(255,255,255,0.82)"
          fontSize="11"
          fontWeight="700"
          fontFamily="var(--font-ja)"
        >
          構築した仕組み｜営業リスト管理・半自動運用フロー
        </text>

        {/* Flow rows */}
        {/* Step 1 */}
        <rect
          x="20"
          y="52"
          width="200"
          height="54"
          rx="10"
          fill="#1D222B"
          stroke="rgba(51,182,222,0.45)"
          strokeWidth="1.2"
        />
        <text x="32" y="72" fill="#33B6DE" fontSize="10" fontWeight="700" fontFamily="var(--font-num)">
          STEP 01 · AUTO
        </text>
        <text x="32" y="92" fill="#FFFFFF" fontSize="12.5" fontWeight="700" fontFamily="var(--font-ja)">
          営業リスト収集・約5万社管理
        </text>

        {/* Arrow 1->2 */}
        <path d="M 222 79 H 238" stroke="#33B6DE" strokeWidth="1.8" />
        <path d="M 234 74 L 241 79 L 234 84" fill="none" stroke="#33B6DE" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />

        {/* Step 2 */}
        <rect
          x="244"
          y="52"
          width="196"
          height="54"
          rx="10"
          fill="#1D222B"
          stroke="rgba(51,182,222,0.45)"
          strokeWidth="1.2"
        />
        <text x="256" y="72" fill="#33B6DE" fontSize="10" fontWeight="700" fontFamily="var(--font-num)">
          STEP 02 · CLEAN
        </text>
        <text x="256" y="92" fill="#FFFFFF" fontSize="12.5" fontWeight="700" fontFamily="var(--font-ja)">
          重複除外・対象条件の自動整理
        </text>

        {/* Connector down */}
        <path d="M 342 108 V 124 H 120 V 134" fill="none" stroke="rgba(255,255,255,0.28)" strokeWidth="1.4" strokeDasharray="3 3" />

        {/* Step 3 */}
        <rect
          x="20"
          y="136"
          width="200"
          height="54"
          rx="10"
          fill="#261B17"
          stroke="#C94D28"
          strokeWidth="1.4"
        />
        <text x="32" y="156" fill="#FF9F7A" fontSize="10" fontWeight="700" fontFamily="var(--font-num)">
          STEP 03 · HUMAN CHECK
        </text>
        <text x="32" y="176" fill="#FFFFFF" fontSize="12.5" fontWeight="700" fontFamily="var(--font-ja)">
          送信準備・担当者による確認
        </text>

        {/* Arrow 3->4 */}
        <path d="M 222 163 H 238" stroke="#C94D28" strokeWidth="1.8" />
        <path d="M 234 158 L 241 163 L 234 168" fill="none" stroke="#C94D28" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />

        {/* Step 4 */}
        <rect
          x="244"
          y="136"
          width="196"
          height="54"
          rx="10"
          fill="#1B2529"
          stroke="#33B6DE"
          strokeWidth="1.4"
        />
        <text x="256" y="156" fill="#33B6DE" fontSize="10" fontWeight="700" fontFamily="var(--font-num)">
          STEP 04 · OPS LOOP
        </text>
        <text x="256" y="176" fill="#FFFFFF" fontSize="12.5" fontWeight="700" fontFamily="var(--font-ja)">
          集客・営業・CSの半自動運用
        </text>

        {/* Result strip */}
        <rect x="20" y="208" width="420" height="56" rx="10" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.1)" />
        <line x1="230" y1="218" x2="230" y2="254" stroke="rgba(255,255,255,0.12)" />
        <text x="36" y="229" fill="rgba(255,255,255,0.62)" fontSize="10.5" fontWeight="600" fontFamily="var(--font-ja)">
          営業まわりの外注体制
        </text>
        <text x="36" y="250" fill="#FFFFFF" fontSize="15" fontWeight="700" fontFamily="var(--font-ja)">
          約15名 <tspan fill="#33B6DE">→</tspan> 約2名
        </text>
        <text x="246" y="229" fill="rgba(255,255,255,0.62)" fontSize="10.5" fontWeight="600" fontFamily="var(--font-ja)">
          同業務の固定費（ご本人申告）
        </text>
        <text x="246" y="250" fill="#FF9F7A" fontSize="15" fontWeight="700" fontFamily="var(--font-ja)">
          約1/10（数万円台）へ
        </text>
      </svg>
    );
  }

  if (diagramKey === "store-dashboard") {
    return (
      <svg
        className="cp-case-svg"
        viewBox="0 0 460 284"
        role="img"
        aria-labelledby="diag-store-title diag-store-desc"
      >
        <title id="diag-store-title">
          複数店舗の経営管理ダッシュボードと体験通知Botのイメージ図
        </title>
        <desc id="diag-store-desc">
          店舗別の売上・稼働率・費用・体験来店と入会状況を一元集計する抽象ダッシュボード画面と新規体験通知Botの構成図。
        </desc>
        <rect x="0" y="0" width="460" height="284" rx="14" fill="#14161A" />
        <rect x="1" y="1" width="458" height="282" rx="13" fill="none" stroke="rgba(255,255,255,0.12)" />
        <rect x="0" y="0" width="460" height="36" rx="14" fill="#1C1F26" />
        <rect x="0" y="22" width="460" height="14" fill="#1C1F26" />
        <circle cx="18" cy="18" r="4" fill="#525866" />
        <circle cx="32" cy="18" r="4" fill="#525866" />
        <circle cx="46" cy="18" r="4" fill="#525866" />
        <text x="64" y="22" fill="rgba(255,255,255,0.82)" fontSize="11" fontWeight="700" fontFamily="var(--font-ja)">
          構築した仕組み｜店舗別 経営管理ダッシュボード（イメージ）
        </text>

        {/* 3 KPI tiles */}
        <rect x="20" y="50" width="132" height="56" rx="9" fill="#1D222B" stroke="rgba(255,255,255,0.1)" />
        <text x="32" y="70" fill="rgba(255,255,255,0.62)" fontSize="10" fontWeight="600" fontFamily="var(--font-ja)">店舗別 売上集計</text>
        <rect x="32" y="81" width="96" height="8" rx="4" fill="rgba(51,182,222,0.22)" />
        <rect x="32" y="81" width="76" height="8" rx="4" fill="#33B6DE" />

        <rect x="164" y="50" width="132" height="56" rx="9" fill="#1D222B" stroke="rgba(255,255,255,0.1)" />
        <text x="176" y="70" fill="rgba(255,255,255,0.62)" fontSize="10" fontWeight="600" fontFamily="var(--font-ja)">稼働率・費用推移</text>
        <rect x="176" y="81" width="96" height="8" rx="4" fill="rgba(51,182,222,0.22)" />
        <rect x="176" y="81" width="68" height="8" rx="4" fill="#2185A8" />

        <rect x="308" y="50" width="132" height="56" rx="9" fill="#1D222B" stroke="rgba(201,77,40,0.45)" />
        <text x="320" y="70" fill="#FF9F7A" fontSize="10" fontWeight="700" fontFamily="var(--font-ja)">体験来店 / 入会状況</text>
        <rect x="320" y="81" width="96" height="8" rx="4" fill="rgba(201,77,40,0.22)" />
        <rect x="320" y="81" width="80" height="8" rx="4" fill="#C94D28" />

        {/* Left bar chart card */}
        <rect x="20" y="118" width="256" height="146" rx="10" fill="#191D24" stroke="rgba(255,255,255,0.1)" />
        <text x="34" y="140" fill="rgba(255,255,255,0.78)" fontSize="11" fontWeight="700" fontFamily="var(--font-ja)">
          各店舗の日次・月次推移（自動集約）
        </text>
        <line x1="34" y1="234" x2="260" y2="234" stroke="rgba(255,255,255,0.14)" />
        <rect x="48" y="192" width="22" height="42" rx="4" fill="rgba(51,182,222,0.48)" />
        <rect x="84" y="176" width="22" height="58" rx="4" fill="rgba(51,182,222,0.68)" />
        <rect x="120" y="184" width="22" height="50" rx="4" fill="rgba(51,182,222,0.58)" />
        <rect x="156" y="164" width="22" height="70" rx="4" fill="#33B6DE" />
        <rect x="192" y="170" width="22" height="64" rx="4" fill="rgba(201,77,40,0.82)" />
        <rect x="228" y="156" width="22" height="78" rx="4" fill="#C94D28" />
        <text x="34" y="252" fill="rgba(255,255,255,0.55)" fontSize="10" fontFamily="var(--font-ja)">
          ※画面構成の概念図（顧客実データは非表示）
        </text>

        {/* Right Bot + Time metric */}
        <rect x="288" y="118" width="152" height="68" rx="10" fill="#1B2529" stroke="rgba(51,182,222,0.45)" />
        <text x="300" y="139" fill="#33B6DE" fontSize="10" fontWeight="700" fontFamily="var(--font-num)">
          BOT NOTIFICATION
        </text>
        <text x="300" y="158" fill="#FFFFFF" fontSize="12" fontWeight="700" fontFamily="var(--font-ja)">
          新規体験の自動通知
        </text>
        <text x="300" y="175" fill="rgba(255,255,255,0.68)" fontSize="10" fontFamily="var(--font-ja)">
          予約・来店を即時共有
        </text>

        <rect x="288" y="196" width="152" height="68" rx="10" fill="#261B17" stroke="rgba(201,77,40,0.6)" />
        <text x="300" y="216" fill="#FF9F7A" fontSize="10" fontWeight="700" fontFamily="var(--font-ja)">
          毎日の確認時間
        </text>
        <text x="300" y="238" fill="#FFFFFF" fontSize="13.5" fontWeight="700" fontFamily="var(--font-ja)">
          約1時間 → 5〜10分
        </text>
        <text x="300" y="254" fill="rgba(255,255,255,0.68)" fontSize="10" fontFamily="var(--font-ja)">
          導入3か月時点・ご本人申告
        </text>
      </svg>
    );
  }

  if (diagramKey === "lp-production-ai") {
    return (
      <svg
        className="cp-case-svg"
        viewBox="0 0 460 284"
        role="img"
        aria-labelledby="diag-lp-title diag-lp-desc"
      >
        <title id="diag-lp-title">
          自社ノウハウ連携のLP・営業資料AI制作内製化フローのイメージ図
        </title>
        <desc id="diag-lp-desc">
          自社ノウハウ読込から構成・原稿生成、人による最終確認を経て1週間未満で社内完結する制作フローと、スマホ遠隔指示・保守自動化の構成図。
        </desc>
        <rect x="0" y="0" width="460" height="284" rx="14" fill="#14161A" />
        <rect x="1" y="1" width="458" height="282" rx="13" fill="none" stroke="rgba(255,255,255,0.12)" />
        <rect x="0" y="0" width="460" height="36" rx="14" fill="#1C1F26" />
        <rect x="0" y="22" width="460" height="14" fill="#1C1F26" />
        <circle cx="18" cy="18" r="4" fill="#525866" />
        <circle cx="32" cy="18" r="4" fill="#525866" />
        <circle cx="46" cy="18" r="4" fill="#525866" />
        <text x="64" y="22" fill="rgba(255,255,255,0.82)" fontSize="11" fontWeight="700" fontFamily="var(--font-ja)">
          構築した仕組み｜LP・営業資料の社内AI制作フロー
        </text>

        {/* 3 horizontal pipeline cards */}
        <rect x="20" y="54" width="126" height="72" rx="10" fill="#1D222B" stroke="rgba(51,182,222,0.45)" />
        <text x="32" y="74" fill="#33B6DE" fontSize="10" fontWeight="700" fontFamily="var(--font-num)">01 · INPUT</text>
        <text x="32" y="94" fill="#FFFFFF" fontSize="12" fontWeight="700" fontFamily="var(--font-ja)">自社ノウハウ読込</text>
        <text x="32" y="112" fill="rgba(255,255,255,0.64)" fontSize="10" fontFamily="var(--font-ja)">提案型・訴求軸を反映</text>

        <path d="M 148 90 H 163" stroke="#33B6DE" strokeWidth="1.8" />
        <path d="M 159 85 L 165 90 L 159 95" fill="none" stroke="#33B6DE" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />

        <rect x="167" y="54" width="126" height="72" rx="10" fill="#1D222B" stroke="rgba(51,182,222,0.45)" />
        <text x="179" y="74" fill="#33B6DE" fontSize="10" fontWeight="700" fontFamily="var(--font-num)">02 · GENERATE</text>
        <text x="179" y="94" fill="#FFFFFF" fontSize="12" fontWeight="700" fontFamily="var(--font-ja)">構成・原稿を自動生成</text>
        <text x="179" y="112" fill="rgba(255,255,255,0.64)" fontSize="10" fontFamily="var(--font-ja)">LP・営業資料を一貫作成</text>

        <path d="M 295 90 H 310" stroke="#C94D28" strokeWidth="1.8" />
        <path d="M 306 85 L 312 90 L 306 95" fill="none" stroke="#C94D28" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />

        <rect x="314" y="54" width="126" height="72" rx="10" fill="#261B17" stroke="#C94D28" strokeWidth="1.4" />
        <text x="326" y="74" fill="#FF9F7A" fontSize="10" fontWeight="700" fontFamily="var(--font-num)">03 · REVIEW</text>
        <text x="326" y="94" fill="#FFFFFF" fontSize="12" fontWeight="700" fontFamily="var(--font-ja)">人の最終確認・仕上げ</text>
        <text x="326" y="112" fill="rgba(255,255,255,0.7)" fontSize="10" fontFamily="var(--font-ja)">1週間未満で社内完結</text>

        {/* Secondary operational strip */}
        <rect x="20" y="140" width="204" height="52" rx="9" fill="#191D24" stroke="rgba(255,255,255,0.12)" />
        <text x="32" y="160" fill="#33B6DE" fontSize="10" fontWeight="700" fontFamily="var(--font-ja)">＋ 既存システム保守・エラー対応</text>
        <text x="32" y="179" fill="rgba(255,255,255,0.8)" fontSize="11.5" fontFamily="var(--font-ja)">AI自動化により保守費用を削減</text>

        <rect x="236" y="140" width="204" height="52" rx="9" fill="#191D24" stroke="rgba(255,255,255,0.12)" />
        <text x="248" y="160" fill="#33B6DE" fontSize="10" fontWeight="700" fontFamily="var(--font-ja)">＋ スマホ遠隔指示動線</text>
        <text x="248" y="179" fill="rgba(255,255,255,0.8)" fontSize="11.5" fontFamily="var(--font-ja)">スマホから業務指示まで完結</text>

        {/* Bottom Before/After bar */}
        <rect x="20" y="208" width="420" height="56" rx="10" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.1)" />
        <line x1="216" y1="218" x2="216" y2="254" stroke="rgba(255,255,255,0.12)" />
        <text x="34" y="229" fill="rgba(255,255,255,0.62)" fontSize="10.5" fontWeight="600" fontFamily="var(--font-ja)">制作リードタイム</text>
        <text x="34" y="250" fill="#FFFFFF" fontSize="14" fontWeight="700" fontFamily="var(--font-ja)">
          1ヶ月以上 <tspan fill="#33B6DE">→</tspan> 1週間未満
        </text>
        <text x="226" y="229" fill="rgba(255,255,255,0.62)" fontSize="10.5" fontWeight="600" fontFamily="var(--font-ja)">外注費（LP・営業資料）</text>
        <text x="226" y="250" fill="#FF9F7A" fontSize="12.5" fontWeight="700" fontFamily="var(--font-ja)">
          110万円 → 月数万円で社内完結
        </text>
      </svg>
    );
  }

  return (
    <svg
      className="cp-case-svg"
      viewBox="0 0 460 284"
      role="img"
      aria-labelledby="diag-ops-title diag-ops-desc"
    >
      <title id="diag-ops-title">
        Discord自動納期通知とTikTok投稿実績自動収集フローのイメージ図
      </title>
      <desc id="diag-ops-desc">
        進行台帳から外部動画編集者への毎朝Discord自動納期通知と、TikTok投稿実績の自動収集・投稿間隔アラートを統合した構成図。
      </desc>
      <rect x="0" y="0" width="460" height="284" rx="14" fill="#14161A" />
      <rect x="1" y="1" width="458" height="282" rx="13" fill="none" stroke="rgba(255,255,255,0.12)" />
      <rect x="0" y="0" width="460" height="36" rx="14" fill="#1C1F26" />
      <rect x="0" y="22" width="460" height="14" fill="#1C1F26" />
      <circle cx="18" cy="18" r="4" fill="#525866" />
      <circle cx="32" cy="18" r="4" fill="#525866" />
      <circle cx="46" cy="18" r="4" fill="#525866" />
      <text x="64" y="22" fill="rgba(255,255,255,0.82)" fontSize="11" fontWeight="700" fontFamily="var(--font-ja)">
        構築した仕組み｜Discord納期通知＆TikTok自動収集フロー
      </text>

      {/* Left trigger */}
      <rect x="20" y="64" width="122" height="118" rx="10" fill="#1D222B" stroke="rgba(51,182,222,0.45)" />
      <text x="32" y="86" fill="#33B6DE" fontSize="10" fontWeight="700" fontFamily="var(--font-num)">DAILY JOB</text>
      <text x="32" y="108" fill="#FFFFFF" fontSize="12.5" fontWeight="700" fontFamily="var(--font-ja)">進行台帳・</text>
      <text x="32" y="126" fill="#FFFFFF" fontSize="12.5" fontWeight="700" fontFamily="var(--font-ja)">投稿予定を</text>
      <text x="32" y="144" fill="#FFFFFF" fontSize="12.5" fontWeight="700" fontFamily="var(--font-ja)">毎朝自動取得</text>
      <text x="32" y="168" fill="rgba(255,255,255,0.62)" fontSize="10" fontFamily="var(--font-ja)">60社超の案件対応</text>

      {/* Branches */}
      <path d="M 142 100 H 168" stroke="#33B6DE" strokeWidth="1.8" />
      <path d="M 164 95 L 170 100 L 164 105" fill="none" stroke="#33B6DE" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />

      <path d="M 142 152 H 168" stroke="#C94D28" strokeWidth="1.8" />
      <path d="M 164 147 L 170 152 L 164 157" fill="none" stroke="#C94D28" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />

      {/* Top lane */}
      <rect x="174" y="56" width="266" height="58" rx="10" fill="#1B2529" stroke="#33B6DE" strokeWidth="1.3" />
      <text x="188" y="76" fill="#33B6DE" fontSize="10" fontWeight="700" fontFamily="var(--font-num)">DISCORD AUTO ALERT</text>
      <text x="188" y="96" fill="#FFFFFF" fontSize="12" fontWeight="700" fontFamily="var(--font-ja)">外部動画編集者へ毎朝自動で納期通知</text>

      {/* Bottom lane */}
      <rect x="174" y="126" width="266" height="64" rx="10" fill="#261B17" stroke="#C94D28" strokeWidth="1.3" />
      <text x="188" y="146" fill="#FF9F7A" fontSize="10" fontWeight="700" fontFamily="var(--font-num)">TIKTOK DASHBOARD &amp; ALERT</text>
      <text x="188" y="166" fill="#FFFFFF" fontSize="12" fontWeight="700" fontFamily="var(--font-ja)">投稿実績の自動収集・投稿間隔アラート</text>
      <text x="188" y="182" fill="rgba(255,255,255,0.68)" fontSize="10" fontFamily="var(--font-ja)">動画編集フロー再設計と一体で運用</text>

      {/* Result strip */}
      <rect x="20" y="208" width="420" height="56" rx="10" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.1)" />
      <line x1="220" y1="218" x2="220" y2="254" stroke="rgba(255,255,255,0.12)" />
      <text x="36" y="229" fill="rgba(255,255,255,0.62)" fontSize="10.5" fontWeight="600" fontFamily="var(--font-ja)">人力での進行管理作業</text>
      <text x="36" y="250" fill="#FFFFFF" fontSize="15" fontWeight="700" fontFamily="var(--font-ja)">半分以上を削減</text>
      <text x="236" y="229" fill="rgba(255,255,255,0.62)" fontSize="10.5" fontWeight="600" fontFamily="var(--font-ja)">対応可能な取引社数</text>
      <text x="236" y="250" fill="#FF9F7A" fontSize="15" fontWeight="700" fontFamily="var(--font-ja)">60社超 → 100社規模へ</text>
    </svg>
  );
}
