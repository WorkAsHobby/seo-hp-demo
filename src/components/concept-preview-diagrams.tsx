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
          営業リスト収集・管理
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
          店舗の売上・稼働率 経営管理ダッシュボードと集計業務AI見直しのイメージ図
        </title>
        <desc id="diag-store-desc">
          店舗の売上・稼働率データを経営管理ダッシュボードへ自動集約し、毎日1日5〜10分で確認できる運用と、数時間かかっていた集計業務のAI見直しを示す構成図。
        </desc>
        <rect x="0" y="0" width="460" height="284" rx="14" fill="#14161A" />
        <rect x="1" y="1" width="458" height="282" rx="13" fill="none" stroke="rgba(255,255,255,0.12)" />
        <rect x="0" y="0" width="460" height="36" rx="14" fill="#1C1F26" />
        <rect x="0" y="22" width="460" height="14" fill="#1C1F26" />
        <circle cx="18" cy="18" r="4" fill="#525866" />
        <circle cx="32" cy="18" r="4" fill="#525866" />
        <circle cx="46" cy="18" r="4" fill="#525866" />
        <text x="64" y="22" fill="rgba(255,255,255,0.82)" fontSize="11" fontWeight="700" fontFamily="var(--font-ja)">
          構築した仕組み｜店舗 経営管理ダッシュボード（イメージ）
        </text>

        {/* 3 pipeline tiles */}
        <rect x="20" y="50" width="126" height="62" rx="9" fill="#1D222B" stroke="rgba(51,182,222,0.45)" />
        <text x="32" y="69" fill="#33B6DE" fontSize="9.5" fontWeight="700" fontFamily="var(--font-num)">01 · DATA</text>
        <text x="32" y="88" fill="#FFFFFF" fontSize="11.5" fontWeight="700" fontFamily="var(--font-ja)">店舗の売上・稼働率</text>
        <text x="32" y="103" fill="rgba(255,255,255,0.64)" fontSize="9.8" fontFamily="var(--font-ja)">日々の店舗データを連携</text>

        <path d="M 148 81 H 163" stroke="#33B6DE" strokeWidth="1.8" />
        <path d="M 159 76 L 165 81 L 159 86" fill="none" stroke="#33B6DE" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />

        <rect x="167" y="50" width="126" height="62" rx="9" fill="#1D222B" stroke="rgba(51,182,222,0.45)" />
        <text x="179" y="69" fill="#33B6DE" fontSize="9.5" fontWeight="700" fontFamily="var(--font-num)">02 · DASHBOARD</text>
        <text x="179" y="88" fill="#FFFFFF" fontSize="11.5" fontWeight="700" fontFamily="var(--font-ja)">経営管理へ自動集約</text>
        <text x="179" y="103" fill="rgba(255,255,255,0.64)" fontSize="9.8" fontFamily="var(--font-ja)">一目で数字を確認</text>

        <path d="M 295 81 H 310" stroke="#C94D28" strokeWidth="1.8" />
        <path d="M 306 76 L 312 81 L 306 86" fill="none" stroke="#C94D28" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />

        <rect x="314" y="50" width="126" height="62" rx="9" fill="#261B17" stroke="rgba(201,77,40,0.6)" />
        <text x="326" y="69" fill="#FF9F7A" fontSize="9.5" fontWeight="700" fontFamily="var(--font-num)">03 · DAILY CHECK</text>
        <text x="326" y="88" fill="#FFFFFF" fontSize="11.5" fontWeight="700" fontFamily="var(--font-ja)">1日5〜10分で確認</text>
        <text x="326" y="103" fill="rgba(255,255,255,0.7)" fontSize="9.8" fontFamily="var(--font-ja)">毎日約1時間から短縮</text>

        {/* Left bar chart card */}
        <rect x="20" y="124" width="256" height="140" rx="10" fill="#191D24" stroke="rgba(255,255,255,0.1)" />
        <text x="34" y="145" fill="rgba(255,255,255,0.78)" fontSize="11" fontWeight="700" fontFamily="var(--font-ja)">
          店舗の売上・稼働率推移（自動集約）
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

        {/* Right AI review + Time metric */}
        <rect x="288" y="124" width="152" height="66" rx="10" fill="#1B2529" stroke="rgba(51,182,222,0.45)" />
        <text x="300" y="144" fill="#33B6DE" fontSize="9.5" fontWeight="700" fontFamily="var(--font-num)">
          AI WORKFLOW REVIEW
        </text>
        <text x="300" y="163" fill="#FFFFFF" fontSize="12" fontWeight="700" fontFamily="var(--font-ja)">
          集計業務もAIで見直し
        </text>
        <text x="300" y="180" fill="rgba(255,255,255,0.68)" fontSize="9.8" fontFamily="var(--font-ja)">
          数時間の社員集計を効率化
        </text>

        <rect x="288" y="198" width="152" height="66" rx="10" fill="#261B17" stroke="rgba(201,77,40,0.6)" />
        <text x="300" y="218" fill="#FF9F7A" fontSize="10" fontWeight="700" fontFamily="var(--font-ja)">
          毎日の確認時間
        </text>
        <text x="300" y="239" fill="#FFFFFF" fontSize="13" fontWeight="700" fontFamily="var(--font-ja)">
          約1時間 → 1日5〜10分
        </text>
        <text x="300" y="255" fill="rgba(255,255,255,0.68)" fontSize="9.8" fontFamily="var(--font-ja)">
          公式LP掲載実績（ご本人申告）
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
          自社ノウハウ学習AIによるLP・営業資料の社内制作フローのイメージ図
        </title>
        <desc id="diag-lp-desc">
          自社ノウハウをAIへ学習させ、LP・営業資料を1週間未満で社内制作し、コンセプトづくりやセールス戦略へ集中できる運用フローの構成図。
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
        <rect x="20" y="54" width="126" height="76" rx="10" fill="#1D222B" stroke="rgba(51,182,222,0.45)" />
        <text x="32" y="74" fill="#33B6DE" fontSize="9.5" fontWeight="700" fontFamily="var(--font-num)">01 · LEARNING</text>
        <text x="32" y="95" fill="#FFFFFF" fontSize="11.5" fontWeight="700" fontFamily="var(--font-ja)">自社ノウハウをAI学習</text>
        <text x="32" y="114" fill="rgba(255,255,255,0.64)" fontSize="9.8" fontFamily="var(--font-ja)">進め方・相性に適合</text>

        <path d="M 148 92 H 163" stroke="#33B6DE" strokeWidth="1.8" />
        <path d="M 159 87 L 165 92 L 159 97" fill="none" stroke="#33B6DE" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />

        <rect x="167" y="54" width="126" height="76" rx="10" fill="#1D222B" stroke="rgba(51,182,222,0.45)" />
        <text x="179" y="74" fill="#33B6DE" fontSize="9.5" fontWeight="700" fontFamily="var(--font-num)">02 · IN-HOUSE</text>
        <text x="179" y="95" fill="#FFFFFF" fontSize="11.5" fontWeight="700" fontFamily="var(--font-ja)">LP・営業資料を制作</text>
        <text x="179" y="114" fill="rgba(255,255,255,0.64)" fontSize="9.8" fontFamily="var(--font-ja)">1週間未満で社内完結</text>

        <path d="M 295 92 H 310" stroke="#C94D28" strokeWidth="1.8" />
        <path d="M 306 87 L 312 92 L 306 97" fill="none" stroke="#C94D28" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />

        <rect x="314" y="54" width="126" height="76" rx="10" fill="#261B17" stroke="#C94D28" strokeWidth="1.4" />
        <text x="326" y="74" fill="#FF9F7A" fontSize="9.5" fontWeight="700" fontFamily="var(--font-num)">03 · FOCUS</text>
        <text x="326" y="95" fill="#FFFFFF" fontSize="11.5" fontWeight="700" fontFamily="var(--font-ja)">企画・戦略へ集中</text>
        <text x="326" y="114" fill="rgba(255,255,255,0.7)" fontSize="9.8" fontFamily="var(--font-ja)">コンセプト・セールス戦略</text>

        {/* Secondary operational strip */}
        <rect x="20" y="144" width="420" height="48" rx="9" fill="#191D24" stroke="rgba(255,255,255,0.12)" />
        <text x="34" y="164" fill="#33B6DE" fontSize="10" fontWeight="700" fontFamily="var(--font-ja)">仕事の進め方や相性に合わせたAI・仕組みの設計</text>
        <text x="34" y="181" fill="rgba(255,255,255,0.8)" fontSize="11" fontFamily="var(--font-ja)">制作負担を減らし、コンセプトづくりやセールス戦略に集中できる運用へ</text>

        {/* Bottom Before/After bar */}
        <rect x="20" y="208" width="420" height="56" rx="10" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.1)" />
        <line x1="216" y1="218" x2="216" y2="254" stroke="rgba(255,255,255,0.12)" />
        <text x="34" y="229" fill="rgba(255,255,255,0.62)" fontSize="10.5" fontWeight="600" fontFamily="var(--font-ja)">制作期間</text>
        <text x="34" y="250" fill="#FFFFFF" fontSize="13.5" fontWeight="700" fontFamily="var(--font-ja)">
          1ヶ月〜1ヶ月半 <tspan fill="#33B6DE">→</tspan> 1週間未満
        </text>
        <text x="226" y="229" fill="rgba(255,255,255,0.62)" fontSize="10.5" fontWeight="600" fontFamily="var(--font-ja)">外注費（LP・営業資料）</text>
        <text x="226" y="250" fill="#FF9F7A" fontSize="12.5" fontWeight="700" fontFamily="var(--font-ja)">
          110万円（税込）→ 社内完結へ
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
        Discord自動納期通知と投稿実績自動収集フローのイメージ図
      </title>
      <desc id="diag-ops-desc">
        進行台帳から外部動画編集者へのDiscord自動納期通知と、投稿実績の自動収集・投稿間隔アラートを統合した構成図。
      </desc>
      <rect x="0" y="0" width="460" height="284" rx="14" fill="#14161A" />
      <rect x="1" y="1" width="458" height="282" rx="13" fill="none" stroke="rgba(255,255,255,0.12)" />
      <rect x="0" y="0" width="460" height="36" rx="14" fill="#1C1F26" />
      <rect x="0" y="22" width="460" height="14" fill="#1C1F26" />
      <circle cx="18" cy="18" r="4" fill="#525866" />
      <circle cx="32" cy="18" r="4" fill="#525866" />
      <circle cx="46" cy="18" r="4" fill="#525866" />
      <text x="64" y="22" fill="rgba(255,255,255,0.82)" fontSize="11" fontWeight="700" fontFamily="var(--font-ja)">
        構築した仕組み｜Discord納期通知＆投稿実績自動収集フロー
      </text>

      {/* Left trigger */}
      <rect x="20" y="64" width="122" height="118" rx="10" fill="#1D222B" stroke="rgba(51,182,222,0.45)" />
      <text x="32" y="86" fill="#33B6DE" fontSize="10" fontWeight="700" fontFamily="var(--font-num)">DAILY JOB</text>
      <text x="32" y="108" fill="#FFFFFF" fontSize="12.5" fontWeight="700" fontFamily="var(--font-ja)">進行台帳・</text>
      <text x="32" y="126" fill="#FFFFFF" fontSize="12.5" fontWeight="700" fontFamily="var(--font-ja)">投稿予定を</text>
      <text x="32" y="144" fill="#FFFFFF" fontSize="12.5" fontWeight="700" fontFamily="var(--font-ja)">自動で取得</text>
      <text x="32" y="168" fill="rgba(255,255,255,0.62)" fontSize="10" fontFamily="var(--font-ja)">多数案件を一元管理</text>

      {/* Branches */}
      <path d="M 142 100 H 168" stroke="#33B6DE" strokeWidth="1.8" />
      <path d="M 164 95 L 170 100 L 164 105" fill="none" stroke="#33B6DE" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />

      <path d="M 142 152 H 168" stroke="#C94D28" strokeWidth="1.8" />
      <path d="M 164 147 L 170 152 L 164 157" fill="none" stroke="#C94D28" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />

      {/* Top lane */}
      <rect x="174" y="56" width="266" height="58" rx="10" fill="#1B2529" stroke="#33B6DE" strokeWidth="1.3" />
      <text x="188" y="76" fill="#33B6DE" fontSize="10" fontWeight="700" fontFamily="var(--font-num)">DISCORD AUTO ALERT</text>
      <text x="188" y="96" fill="#FFFFFF" fontSize="12" fontWeight="700" fontFamily="var(--font-ja)">外部動画編集者へ自動で納期通知</text>

      {/* Bottom lane */}
      <rect x="174" y="126" width="266" height="64" rx="10" fill="#261B17" stroke="#C94D28" strokeWidth="1.3" />
      <text x="188" y="146" fill="#FF9F7A" fontSize="10" fontWeight="700" fontFamily="var(--font-num)">DASHBOARD &amp; ALERT</text>
      <text x="188" y="166" fill="#FFFFFF" fontSize="12" fontWeight="700" fontFamily="var(--font-ja)">投稿実績の自動収集・投稿間隔アラート</text>
      <text x="188" y="182" fill="rgba(255,255,255,0.68)" fontSize="10" fontFamily="var(--font-ja)">動画編集フロー再設計と一体で運用</text>

      {/* Result strip */}
      <rect x="20" y="208" width="420" height="56" rx="10" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.1)" />
      <line x1="220" y1="218" x2="220" y2="254" stroke="rgba(255,255,255,0.12)" />
      <text x="36" y="229" fill="rgba(255,255,255,0.62)" fontSize="10.5" fontWeight="600" fontFamily="var(--font-ja)">進行管理・納期追い・投稿確認</text>
      <text x="36" y="250" fill="#FFFFFF" fontSize="14" fontWeight="700" fontFamily="var(--font-ja)">自動通知・収集で効率化</text>
      <text x="236" y="229" fill="rgba(255,255,255,0.62)" fontSize="10.5" fontWeight="600" fontFamily="var(--font-ja)">拡大フェーズの運用体制</text>
      <text x="236" y="250" fill="#FF9F7A" fontSize="14" fontWeight="700" fontFamily="var(--font-ja)">少人数で回る体制へ改善</text>
    </svg>
  );
}
