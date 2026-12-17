import { COMPANY, SITE_NAME, SITE_URL } from "@/lib/constants";

export type NavItem = {
  readonly label: string;
  readonly href: string;
};

export type FaqItem = {
  readonly question: string;
  readonly answer: string;
};

export type ServiceOverview = {
  readonly slug: "ai" | "sales-enablement" | "staffing" | "bootcamp";
  readonly href: string;
  readonly number: string;
  readonly audience: string;
  readonly label: string;
  readonly english: string;
  readonly headline: string;
  readonly summary: string;
  readonly targetProblems: readonly string[];
  readonly deliverables: readonly { readonly title: string; readonly body: string }[];
  readonly goodFit: readonly string[];
  readonly notGoodFit: readonly string[];
  readonly steps: readonly { readonly title: string; readonly body: string }[];
  readonly pricingSummary: string;
  readonly faqs: readonly FaqItem[];
  readonly relatedCaseSlugs: readonly string[];
  readonly relatedColumnSlugs: readonly string[];
  readonly relatedSolutionSlugs: readonly string[];
};

export type CaseStudyItem = {
  readonly slug: string;
  readonly number: string;
  readonly category: string;
  readonly industryLabel: string;
  readonly statusNote: string;
  readonly title: string;
  readonly summary: string;
  readonly challenge: string;
  readonly approach: readonly string[];
  readonly deliverables: readonly string[];
  readonly expectedKpis: readonly string[];
  readonly confirmedResultPlaceholder: string;
  readonly customerVoicePlaceholder: string;
  readonly serviceHref: string;
  readonly serviceLabel: string;
  readonly solutionHref: string;
  readonly solutionLabel: string;
  readonly relatedColumnSlugs: readonly string[];
  readonly publishedAt: string;
};

export type SolutionPageItem = {
  readonly slug: "b2b-sales-ai" | "tokyo-ai-consulting";
  readonly kind: "テーマ別支援" | "地域別支援";
  readonly href: string;
  readonly metaTitle: string;
  readonly metaDescription: string;
  readonly h1: string;
  readonly lead: string;
  readonly aiSummary: string;
  readonly uniqueContextTitle: string;
  readonly uniqueContextPoints: readonly { readonly title: string; readonly body: string }[];
  readonly supportMenu: readonly { readonly title: string; readonly body: string }[];
  readonly goodFit: readonly string[];
  readonly notGoodFit: readonly string[];
  readonly pricingNote: string;
  readonly faqs: readonly FaqItem[];
  readonly crossSolutionHref: string;
  readonly crossSolutionLabel: string;
  readonly crossSolutionSummary: string;
  readonly primaryServiceHref: string;
  readonly primaryServiceLabel: string;
  readonly relatedCaseSlugs: readonly string[];
  readonly relatedColumnSlugs: readonly string[];
};

export type ColumnSection = {
  readonly heading: string;
  readonly paragraphs: readonly string[];
  readonly bullets?: readonly string[];
  readonly inlineLink?: {
    readonly prefix: string;
    readonly label: string;
    readonly href: string;
    readonly suffix: string;
  };
};

export type ColumnArticle = {
  readonly slug: string;
  readonly category: string;
  readonly publishedAt: string;
  readonly updatedAt: string;
  readonly readingMinutes: number;
  readonly metaTitle: string;
  readonly metaDescription: string;
  readonly title: string;
  readonly lead: string;
  readonly summaryPoints: readonly string[];
  readonly sections: readonly ColumnSection[];
  readonly faqs: readonly FaqItem[];
  readonly relatedServiceHref: string;
  readonly relatedServiceLabel: string;
  readonly relatedCaseSlug: string;
  readonly relatedSolutionHref: string;
  readonly relatedSolutionLabel: string;
};

export const PLACEHOLDER_BADGE = "[公開前確認・差し替え対象]" as const;

export const HEADER_TAGLINE =
  "法人向けAI活用支援・営業組織構築" as const;

export const BLUEPRINT_NAV_ITEMS: readonly NavItem[] = [
  { label: "サービス", href: "/services" },
  { label: "選ばれる理由", href: "/why-wah" },
  { label: "導入事例", href: "/cases" },
  { label: "コラム", href: "/column" },
  { label: "会社概要", href: "/about" },
] as const;

export const FV_AI_SUMMARY =
  "株式会社WorkAsHobby（東京都品川区西五反田・2023年創業）は、中堅・中小企業を中心に、AI活用支援を主軸とした業務実装パートナーです。単なるツール導入や座学研修にとどまらず、対象業務の洗い出し、プロンプト・型・業務連携の実装、現場定着、効果検証まで一貫して伴走します。新規のAI実装支援スタンダードは基本6か月・月額16万5,000円（税込）、初期費用55万円（税込・一括払いで免除）。営業組織づくり・副業人材活用も含め、売上拡大・コスト削減・時間創出に直結する仕組みをつくります。" as const;

export const ABOUT_AI_SUMMARY =
  "株式会社WorkAsHobbyは、東京都品川区西五反田を拠点に、法人向けAI活用支援（主事業）、営業組織づくり・研修、副業人材マッチング・BPO、個人向け副業支援プログラムの4事業を展開しています。代表の小泉頌二郎が大手企業・スタートアップで培った営業と事業運営の現場知見をもとに、「提案資料や単発研修で終わらせず、現場で毎日使われる業務の仕組みを残すこと」を重視しています。新規スタンダード（1業務の実装支援・基本6か月）は月額16万5,000円（税込）・初期費用55万円（税込・一括払いで免除）を標準とし、対象業務と完成条件を事前に合意したうえで着手します。" as const;

export const FOOTER_AI_LONG_SUMMARY =
  "株式会社WorkAsHobby（WorkAsHobby Inc.／所在地：東京都品川区西五反田八丁目1番13号 5階）は、法人向けにAI業務実装支援・AI業務コンサルティング、営業組織構築・プレイブック整備・研修、副業人材マッチング・BPO、および個人向け副業支援プログラムを提供する企業です。AI活用支援では「どの業務から始めるべきか決められない」「集計・転記・資料作成に時間がかかる」「AIを試したが現場に定着しない」といった課題に対し、元資料・業務工程・担当者の判断ポイントを整理したうえで、実際に業務で動く仕組み・確認手順・引継ぎ資料まで構築します。東京都内・首都圏での対面相談および全国オンライン対応に対応しています。個別事例の実名・定量実績数値および代表者実写真については、現在プレビュー確認段階のため公開前確認・差し替え対象として境界を明示しています。" as const;

export const AI_STANDARD_PRICING = {
  planName: "AI業務実装支援 新規スタンダード（標準条件）",
  scope: "1業務の実装支援",
  duration: "基本6か月",
  monthlyFee: "月額 165,000円（税込）",
  initialFee: "初期費用 550,000円（税込）※一括払いの場合は免除",
  payment: "カード分割可（分割手数料は先方負担）",
  note: "上記は2026年12月8日以降の標準案内条件（全額税込）です。対象業務の追加、期間・支払条件の変更、個別開発を伴う場合は事前のヒアリング・見積で確認します。新規AI支援全体の概算（目安99万円（税込）〜）とは適用範囲が異なります。",
} as const;

export const REPRESENTATIVE_PROFILE = {
  name: "小泉 頌二郎",
  title: "代表取締役 / Founder",
  englishName: "Shojiro Koizumi",
  photoStatus: PLACEHOLDER_BADGE,
  photoSpecNote:
    "公開前に代表者本人の実写真（自然光ポートレート・商談風景）へ差し替え予定",
  shortMessage:
    "AIも営業手法も、現場の担当者が普段の業務で使い続けられなければ事業は変わりません。まずはいま困っている業務と目標を率直にお聞かせください。",
  career: [
    {
      period: "2007–2017",
      company: "NTT東日本",
      role: "パートナー営業",
      work: "販売分析の手法を標準化し、業務改善の取り組みとして全社に展開。",
    },
    {
      period: "2017–2019",
      company: "Huawei Japan",
      role: "新規事業開発 / EC販売戦略リーダー",
      work: "新規カテゴリの販売戦略とロードマップを策定。",
    },
    {
      period: "2019–2023",
      company: "カケハシ",
      role: "Alliance Director",
      work: "アライアンスチームを立ち上げ、パートナー企業との事業提携を推進。",
    },
    {
      period: "2024–2025",
      company: "プラゴ",
      role: "執行役員",
      work: "営業体制を再構築し、事業の業務オペレーションを再編。",
    },
  ],
} as const;

export const CUSTOMER_VOICE_SLOTS = [
  {
    id: "voice-01",
    tag: "AI活用支援・営業業務",
    companyLabel: "BtoB法人企業 営業責任者枠",
    status: PLACEHOLDER_BADGE,
    previewSummary:
      "提案書作成・商談後フォローのAI組み込みに関する、導入前の課題と定着後の実務変化コメントを掲載予定（顧客の明示許可取得後に反映）。",
  },
  {
    id: "voice-02",
    tag: "AI活用支援・バックオフィス",
    companyLabel: "中堅企業 事業運営担当枠",
    status: PLACEHOLDER_BADGE,
    previewSummary:
      "月次集計・報告資料の標準化と確認手順の整備について、現場担当者の使い勝手・手戻り削減に関するコメントを掲載予定（顧客許可後に反映）。",
  },
  {
    id: "voice-03",
    tag: "営業組織づくり・研修",
    companyLabel: "成長期BtoB企業 経営層枠",
    status: PLACEHOLDER_BADGE,
    previewSummary:
      "営業プレイブック設計・CRM運用整理・商談振り返り定着に対する評価コメントを掲載予定（実名または許可済み匿名表記で反映）。",
  },
] as const;

export const WHY_WAH_COMPARISON = [
  {
    axis: "支援のゴール",
    wah: "対象業務が現場で毎日回り、売上・コスト・時間の変化を確認できる状態",
    toolVendor: "ツールアカウントの導入・初期設定の完了",
    trainingFirm: "座学研修・ワークショップの実施完了",
    largeConsult: "戦略レポート・構想提案書の納品",
  },
  {
    axis: "業務理解と設計",
    wah: "普段の元資料・工程・確認待ちまで把握し、AIと人の判断境界を設計",
    toolVendor: "ツール機能の紹介中心で業務フロー見直しは顧客任せになりやすい",
    trainingFirm: "一般論のプロンプト演習が中心で自社業務へ落ちにくい",
    largeConsult: "上流構想は緻密だが現場実装は別発注になりやすい",
  },
  {
    axis: "定着と引継ぎ",
    wah: "操作手順・確認基準・引継ぎ資料まで整え、担当者が自走できる状態へ",
    toolVendor: "導入後の運用定着・改善伴走は範囲外になりやすい",
    trainingFirm: "研修終了後に利用が止まり、個人利用にとどまりやすい",
    largeConsult: "運用改善まで含めると高額・長期化しやすい",
  },
  {
    axis: "料金・着手しやすさ",
    wah: "1業務から標準条件（月額16.5万円税込・基本6か月）で明確に着手可能",
    toolVendor: "ライセンス費＋都度カスタマイズ費用が見えにくい",
    trainingFirm: "単発費は抑えやすいが実務実装には別途投資が必要",
    largeConsult: "月額数百万円規模になりやすく中堅・中小企業には負担が大きい",
  },
] as const;

export const SERVICES_DATA: readonly ServiceOverview[] = [
  {
    slug: "ai",
    href: "/ai",
    number: "01",
    audience: "企業向け・主事業",
    label: "AI活用支援（AI業務実装・コンサルティング）",
    english: "AI Implementation",
    headline: "AIを、現場で使い続けられる事業の仕組みへ。",
    summary:
      "「どの業務からAIを使うべきか分からない」「ツールを入れたが定着しない」という法人向けに、業務の洗い出し・対象選定・仕組み構築・現場定着・効果検証まで一貫伴走します。",
    targetProblems: [
      "どの業務からAIを使うと費用対効果が高いか判断できない",
      "集計・転記・報告書・提案書作成に毎週多くの時間を奪われている",
      "生成AIを導入・研修したが個人利用にとどまり、組織の業務フローが変わらない",
      "社内だけでプロンプト・業務連携・確認ルールを整備する余力がない",
    ],
    deliverables: [
      {
        title: "対象業務の整理と導入計画",
        body: "元資料・工程・担当・頻度・手戻りを可視化し、効果と確認負荷を比較したうえで最優先業務と完成条件を合意します。",
      },
      {
        title: "指示文・型・業務連携の構築",
        body: "普段の業務資料を入力し、人の確認・修正を含めて業務を完結できるプロンプト・テンプレート・必要ツール連携を実装します。",
      },
      {
        title: "操作手順・定着研修・効果検証",
        body: "担当者が迷わず運用できる手順書・チェック基準・引継ぎ資料を整え、準備〜確認までの総工数や手戻り変化を検証します。",
      },
    ],
    goodFit: [
      "普段使っている資料や業務手順を共有し、一緒に試行・改善を進められる企業",
      "「ツール導入」ではなく、特定業務の工数削減や提案の質向上をゴールにしたい企業",
      "まずは1業務から確実に定着させ、段階的に社内展開したい中堅・中小企業",
    ],
    notGoodFit: [
      "業務内容や元資料の共有なしに、丸投げで全自動システムだけを求めるケース",
      "現場の確認プロセスや運用変更を一切伴わず、即日の売上保証を求めるケース",
      "大規模な独自AIモデル開発（スクラッチR&D）のみを目的とするケース",
    ],
    steps: [
      {
        title: "初回無料相談・現状ヒアリング",
        body: "困っている業務・目標・現在のツール状況を伺い、AI活用の優先度と支援範囲を整理します。",
      },
      {
        title: "対象業務の分解・完成条件の合意",
        body: "実際の資料と仕事の流れを確認し、AIに任せる工程・人が確認する箇所・効果指標を着手前に揃えます。",
      },
      {
        title: "実装・現場試行・チューニング",
        body: "指示文・型・ツール連携を構築し、実務データで試行。出力品質と操作負担を現場フィードバックで改善します。",
      },
      {
        title: "定着・効果確認・引継ぎ",
        body: "手順書整備と実務トレーニングを行い、準備〜確認までの時間・手戻り変化を検証して自走体制へ引き継ぎます。",
      },
    ],
    pricingSummary:
      "新規スタンダード（1業務の実装支援／基本6か月）：月額165,000円（税込）、初期費用550,000円（税込・一括払いの場合は免除）。カード分割可（分割手数料は先方負担）。",
    faqs: [
      {
        question: "AIの専門知識や専任エンジニアが社内にいなくても相談できますか？",
        answer:
          "はい。専門知識は不要です。現在使っている資料や日々の業務の流れをお聞かせいただくところから、対象業務の選定と進め方を一緒に整理します。",
      },
      {
        question: "料金と初期費用、追加費用の考え方を教えてください。",
        answer:
          "新規のAI業務実装スタンダード（1業務の実装支援・基本6か月）は、月額165,000円（税込）、初期費用550,000円（税込・一括払いの場合は免除）を標準としています。対象業務数の追加や個別開発・外部ツール実費が発生する場合は、着手前に見積書で明示します。",
      },
      {
        question: "導入した既存のAIツールやSaaSはそのまま活かせますか？",
        answer:
          "はい。既存のチャットツール、Google Workspace、Microsoft 365、CRMなどの利用環境を確認し、無理な新規課金を増やさず活かせる運用を優先して設計します。",
      },
      {
        question: "顧客側ではどの程度の作業時間・体制が必要ですか？",
        answer:
          "対象業務の元資料共有と、週次または隔週の定例確認・現場での試用フィードバックにご協力いただきます。無理なく進められる役割分担を着手前に合意します。",
      },
      {
        question: "東京都内での対面打ち合わせには対応していますか？",
        answer:
          "はい。品川区西五反田を拠点としており、東京都内・首都圏での対面相談・現地業務ヒアリングと、全国向けのオンライン支援の両方に対応しています。",
      },
    ],
    relatedCaseSlugs: [
      "b2b-sales-ai-workflow",
      "backoffice-reporting-automation",
    ],
    relatedColumnSlugs: [
      "ai-implementation-failure-patterns",
      "ai-consulting-fee-and-selection-guide",
    ],
    relatedSolutionSlugs: ["b2b-sales-ai", "tokyo-ai-consulting"],
  },
  {
    slug: "sales-enablement",
    href: "/sales-enablement",
    number: "02",
    audience: "企業向け",
    label: "営業組織づくり・研修",
    english: "Sales Enablement",
    headline: "属人化した営業を、チームで再現できる仕組みへ。",
    summary:
      "商談の進め方、営業プレイブック、CRM/KPI運用、育成・振り返りの型を現場目線で整備。トップ営業の暗黙知を組織資産へ変え、AI活用とも連動させます。",
    targetProblems: [
      "売上成果が特定のトップ営業メンバーに依存し、再現性がない",
      "新人・中途入社の立ち上げや商談振り返りがマネージャー任せになっている",
      "CRMに情報が溜まるだけで、次の営業アクションや改善判断につながっていない",
    ],
    deliverables: [
      {
        title: "営業プレイブック・商談設計ガイド",
        body: "ヒアリング項目、課題整理、提案構成、失注振り返りの判断基準をチーム共通の型として文書化します。",
      },
      {
        title: "CRM・KPI運用の再設計",
        body: "誰がいつ何を記録し、どの指標で会議を回すかをシンプルに定義。AIでの商談要約・フォロー連携にも対応します。",
      },
      {
        title: "実商談ベースの研修・伴走育成",
        body: "実際の商談素材を使ったロールプレイ、マネージャーとの1on1設計を通じ、日々の営業活動に定着させます。",
      },
    ],
    goodFit: [
      "法人営業の人数拡大や体制強化にあたり、属人化を解消したい企業",
      "営業プロセス整備と同時に、商談準備・フォローのAI活用も進めたい企業",
    ],
    notGoodFit: [
      "テレアポ代行やアポイント件数のみの成果報酬代行を希望するケース",
      "商談現場の共有やマネージャー層の関与なしに、単発講演のみを求めるケース",
    ],
    steps: [
      {
        title: "営業現場の把握・課題特定",
        body: "既存資料・商談・営業会議を確認し、成果を阻んでいるボトルネックを整理します。",
      },
      {
        title: "プレイブック・管理指標の設計",
        body: "現場で回る最小限の型とCRM入力ルール・KPI設計を行います。",
      },
      {
        title: "実務試行・ロールプレイ定着",
        body: "日々の商談と定例で実際に運用し、現場の違和感を取り除きます。",
      },
      {
        title: "自走体制への引継ぎ",
        body: "マネージャー・メンバーが自律的に更新できる振り返りサイクルを確立します。",
      },
    ],
    pricingSummary:
      "組織規模・支援範囲（プレイブック設計・CRM整理・研修伴走）に応じて個別見積。AI活用支援と組み合わせた設計も可能です。",
    faqs: [
      {
        question: "営業の型やマニュアルがまだ全くなくても依頼できますか？",
        answer:
          "はい。現行の商談の流れや提案資料を棚卸しするところから伴走しますので、事前資料が整っていなくても問題ありません。",
      },
      {
        question: "AI活用支援と営業組織づくりを同時に進めることはできますか？",
        answer:
          "可能です。営業プロセスを整理しながら提案準備や商談後フォローにAIを組み込むことで、定着スピードと現場負担の軽減を両立できます。",
      },
      {
        question: "単発の研修だけ相談することもできますか？",
        answer:
          "ご相談可能です。ただし単発研修で終わらせないため、実務への落とし込み方法まで含めて最適な範囲をご提案します。",
      },
    ],
    relatedCaseSlugs: [
      "sales-playbook-and-enablement",
      "b2b-sales-ai-workflow",
    ],
    relatedColumnSlugs: [
      "sales-enablement-playbook-steps",
      "ai-implementation-failure-patterns",
    ],
    relatedSolutionSlugs: ["b2b-sales-ai", "tokyo-ai-consulting"],
  },
  {
    slug: "staffing",
    href: "/services/staffing",
    number: "03",
    audience: "企業向け",
    label: "副業人材マッチング・BPO",
    english: "Talent & BPO",
    headline: "いま必要な専門性を、業務設計からチームへつなぐ。",
    summary:
      "社内に不足している専門領域を、業務切り出し・人材像定義・マッチング・稼働後の連携支援まで一体でサポートし、チームの実行力を引き上げます。",
    targetProblems: [
      "新規施策やBtoB営業・AI推進に必要な専門人材を正社員採用できていない",
      "外部人材に任せたいが、業務の切り出し方や要件定義が分からない",
      "業務委託を受け入れても連携がうまくいかず、定着しなかった経験がある",
    ],
    deliverables: [
      {
        title: "業務切り出し・人材要件定義",
        body: "事業の優先課題から任せたい業務範囲・役割・社内連携ルールを具体化します。",
      },
      {
        title: "実務経験ある副業人材マッチング",
        body: "本業での実務実績とコミュニケーション適性を踏まえ、課題に合う専門人材をご提案します。",
      },
      {
        title: "稼働後のオンボーディング・BPO連携",
        body: "企業・人材双方の状況を継続確認し、業務の進め方や連携負荷を調整します。",
      },
    ],
    goodFit: [
      "採用難の専門領域を、即戦力の副業プロフェッショナルと柔軟に補いたい企業",
      "業務切り出しから一緒に整理し、実行体制を素早く立ち上げたい企業",
    ],
    notGoodFit: [
      "単純作業の大量派遣や、常駐フルタイム正社員の紹介のみを目的とするケース",
    ],
    steps: [
      {
        title: "課題と業務の整理",
        body: "任せたい仕事・ゴール・社内窓口を明確化します。",
      },
      {
        title: "人材像・支援体制の検討",
        body: "必要な専門性・稼働条件を定義し、マッチングまたはBPO体制を設計します。",
      },
      {
        title: "オンボーディング開始",
        body: "情報共有・進行ルールを整えて実務を開始します。",
      },
      {
        title: "定期フォローと改善",
        body: "企業と人材双方の声を踏まえ、業務範囲や連携を調整します。",
      },
    ],
    pricingSummary:
      "業務範囲・稼働条件・マッチング/BPO形態に応じて個別見積でご案内します。",
    faqs: [
      {
        question: "どんな人材が必要かまだ明確でなくても相談できますか？",
        answer:
          "はい。任せたい業務の切り出しと必要スキルの整理から一緒に進めますので、未整理の段階でご相談いただけます。",
      },
      {
        question: "稼働開始後のフォローも依頼できますか？",
        answer:
          "はい。企業と人材双方の状況を確認しながら、連携ルールや業務範囲の調整まで支援します。",
      },
    ],
    relatedCaseSlugs: [
      "sales-playbook-and-enablement",
      "backoffice-reporting-automation",
    ],
    relatedColumnSlugs: [
      "sales-enablement-playbook-steps",
      "ai-consulting-fee-and-selection-guide",
    ],
    relatedSolutionSlugs: ["b2b-sales-ai", "tokyo-ai-consulting"],
  },
  {
    slug: "bootcamp",
    href: "/services/bootcamp",
    number: "04",
    audience: "個人向け",
    label: "副業支援プログラム",
    english: "Side Business Bootcamp",
    headline: "積み重ねた実務経験を、会社の外で活かす3ヶ月。",
    summary:
      "法人営業・事業企画・バックオフィスなどの実務経験を棚卸しし、強みの言語化・サービス設計・実際の案件提案と面談までを3ヶ月で実践支援します。",
    targetProblems: [
      "副業に関心はあるが、自分の経験が社外でどう価値になるか言語化できない",
      "本業と両立しながら現実的に進められる副業の形が分からない",
      "知識を学ぶだけでなく、実際の案件提案・面談まで挑戦したい",
    ],
    deliverables: [
      {
        title: "キャリア・強みの棚卸しシート",
        body: "これまでの業務経験を「誰のどんな課題を解決できるか」という市場視点で再整理します。",
      },
      {
        title: "提供メニュー・提案書設計",
        body: "本業と無理なく両立できる稼働範囲で、企業に伝わる提案メニューを作成します。",
      },
      {
        title: "実践提案・面談フィードバック",
        body: "実案件への応募・提案・面談の振り返りを通じ、継続的な実践力を磨きます。",
      },
    ],
    goodFit: [
      "これまでの企業での実務経験を活かし、社外でも通用する力を実践で試したい方",
      "受け身の講座ではなく、自ら提案・面談へ動く意欲がある方",
    ],
    notGoodFit: [
      "作業を伴わずに確実な収入保証・案件保証だけを求める方",
    ],
    steps: [
      {
        title: "強みの棚卸し・言語化",
        body: "実務経験から提供可能な価値を整理します。",
      },
      {
        title: "副業メニューの設計",
        body: "ターゲット・提供内容・稼働ペースを設計します。",
      },
      {
        title: "案件提案・面談の実践",
        body: "実際の応募・提案・面談に挑戦し、フィードバックを受けます。",
      },
      {
        title: "振り返りと継続設計",
        body: "実践結果をもとに提案と進め方を磨き、次の挑戦へつなげます。",
      },
    ],
    pricingSummary:
      "3ヶ月実践プログラム。詳細は無料相談時に経験・目的に合わせてご案内します。",
    faqs: [
      {
        question: "副業が初めてでも参加できますか？",
        answer:
          "はい。強みの棚卸しと副業の方向性設計から進めるため、副業未経験の方でもご相談いただけます。",
      },
      {
        question: "受講すれば必ず案件を受注できますか？",
        answer:
          "案件の受注を保証するプログラムではありません。強み整理・提案・面談の実践と振り返りを通じて、受注に向けた行動を徹底支援します。",
      },
    ],
    relatedCaseSlugs: ["sales-playbook-and-enablement"],
    relatedColumnSlugs: ["sales-enablement-playbook-steps"],
    relatedSolutionSlugs: ["b2b-sales-ai"],
  },
] as const;

export const CASE_STUDIES: readonly CaseStudyItem[] = [
  {
    slug: "b2b-sales-ai-workflow",
    number: "01",
    category: "AI活用支援 × 営業業務",
    industryLabel: "BtoB法人営業チーム向け支援モデル",
    statusNote: `${PLACEHOLDER_BADGE} 個別企業名・実測数値・顧客コメントは掲載許可確認後に差し替え`,
    title: "法人営業の提案準備・商談後フォローへのAI組み込み支援モデル",
    summary:
      "商談前の企業調査・提案骨子づくり・商談後の議事整理とフォロー文作成を一連のAI業務フローへ組み込み、営業担当者が顧客対話に集中できる体制を構築する支援型。",
    challenge:
      "営業担当者ごとに企業調査や提案資料の作り方が異なり、1件の商談準備と商談後フォローに多くの時間がかかっていた。生成AIを個人で試すメンバーはいたものの、出力品質にばらつきがありチーム標準として定着していなかった。",
    approach: [
      "既存の提案書・ヒアリングメモ・商談記録をもとに、営業工程ごとの入力情報と完成形を棚卸し",
      "「顧客情報整理→課題仮説→提案骨子→商談後フォロー」の4工程で再利用可能なプロンプトと確認チェックリストを設計",
      "AIが出力する箇所と営業担当者が必ず検証・判断する箇所（事実確認・約束条件）の境界を明文化",
      "現場の営業メンバーと実際の商談準備で試行し、入力負担が低い運用手順書へブラッシュアップ",
    ],
    deliverables: [
      "営業業務AI活用フロー設計書（入力元・担当・確認基準）",
      "提案準備・商談フォロー用の共通指示文テンプレート群",
      "現場向け操作・品質確認ガイドおよび定着トレーニング",
    ],
    expectedKpis: [
      "1商談あたりの事前調査・提案準備時間",
      "商談終了からフォロー送付までのリードタイム",
      "チーム内での共通テンプレート利用率",
    ],
    confirmedResultPlaceholder: `${PLACEHOLDER_BADGE} 実案件の定量成果（準備時間削減率・商談数推移等）は、対象顧客の確認・掲載許諾を得た一次データのみを公開前に反映します。`,
    customerVoicePlaceholder: `${PLACEHOLDER_BADGE} 営業責任者・現場担当者からの導入後コメント（実名または許諾済み匿名表記）を公開前に反映します。`,
    serviceHref: "/ai",
    serviceLabel: "AI活用支援を見る",
    solutionHref: "/solutions/b2b-sales-ai",
    solutionLabel: "法人営業チームのAI活用支援を見る",
    relatedColumnSlugs: [
      "ai-implementation-failure-patterns",
      "sales-enablement-playbook-steps",
    ],
    publishedAt: "2026-12-17",
  },
  {
    slug: "backoffice-reporting-automation",
    number: "02",
    category: "AI活用支援 × 定型業務",
    industryLabel: "中堅・中小企業 バックオフィス・事業運営向け支援モデル",
    statusNote: `${PLACEHOLDER_BADGE} 個別企業名・実測数値・顧客コメントは掲載許可確認後に差し替え`,
    title: "集計・転記・月次報告資料作成の標準化とAI実装支援モデル",
    summary:
      "複数ファイルからの情報転記や月次報告書のドラフト作成など、毎月発生する定型業務を整理し、AI処理と人の確認フローを組み合わせて手戻りと作業負荷を抑える支援型。",
    challenge:
      "月次・週次の報告書や集計作業が特定の担当者に属人化しており、元データの形式ゆれや確認待ちによる手戻りが発生していた。自動化のアイデアはあっても、社内で設計・試行・手順書化までやり切るリソースが不足していた。",
    approach: [
      "開始時の元データ・中間ファイル・最終報告資料・承認フローをすべて洗い出し、手戻りの原因を特定",
      "いきなり複雑な開発を行わず、まずは元データの整形ルールとAI下書き生成の型を1業務に絞って構築",
      "数値照合・機密情報マスキング・最終承認など、必ず人が確認するチェックゲートを運用手順へ組み込み",
      "担当者が不在でも別メンバーが同じ手順で実行できる引継ぎ資料を整備し、月次サイクルで効果と改善点を確認",
    ],
    deliverables: [
      "定型業務フロー可視化シート・ボトルネック整理表",
      "報告ドラフト生成・データ整理用の標準型と確認チェックシート",
      "運用引継ぎマニュアルおよび効果検証レポート型",
    ],
    expectedKpis: [
      "月次・週次報告の準備から承認完了までの総工数",
      "転記ミス・差し戻しによる手戻り件数",
      "業務の属人化解消度（複数名での運用可否）",
    ],
    confirmedResultPlaceholder: `${PLACEHOLDER_BADGE} 実案件の定量成果（月間削減時間・手戻り減少数等）は、対象顧客の確認・掲載許諾を得た一次データのみを公開前に反映します。`,
    customerVoicePlaceholder: `${PLACEHOLDER_BADGE} 事業運営・管理部門担当者からのコメントを公開前に反映します。`,
    serviceHref: "/ai",
    serviceLabel: "AI活用支援を見る",
    solutionHref: "/solutions/tokyo-ai-consulting",
    solutionLabel: "東京・首都圏の法人向けAI活用支援を見る",
    relatedColumnSlugs: [
      "ai-implementation-failure-patterns",
      "ai-consulting-fee-and-selection-guide",
    ],
    publishedAt: "2026-12-17",
  },
  {
    slug: "sales-playbook-and-enablement",
    number: "03",
    category: "営業組織づくり・研修",
    industryLabel: "成長期BtoB企業 営業組織向け支援モデル",
    statusNote: `${PLACEHOLDER_BADGE} 個別企業名・実測数値・顧客コメントは掲載許可確認後に差し替え`,
    title: "属人化した法人営業プロセスの仕組み化・プレイブック定着支援モデル",
    summary:
      "トップ営業の商談設計・ヒアリング観点をプレイブックとして構造化し、CRM運用・商談振り返り・実戦研修を通じてチーム全体の再現性を高める支援型。",
    challenge:
      "新規メンバーを増やしても立ち上がりに時間がかかり、商談の質や受注確度の判断が担当者ごとの感覚に委ねられていた。CRMの入力ルールも統一されておらず、営業会議が現状報告だけで終わっていた。",
    approach: [
      "実際の商談・提案資料・営業会議に同席し、受注に至る商談と失注しやすい商談の差分を言語化",
      "初回ヒアリング・課題整理・提案・クロージングの標準手順を1冊の営業プレイブックへ整理",
      "CRMの必須記録項目を厳選し、次の行動と育成ポイントが見えるKPIレビューの型を構築",
      "模擬商談・実商談レビューを反復し、マネージャーが自走して育成・更新できる運用へ引き継ぎ",
    ],
    deliverables: [
      "法人営業プレイブック（商談フェーズ別ガイド・質問集）",
      "CRM運用ルールおよび営業会議KPIダッシュボード設計",
      "オンボーディング研修・商談振り返りフレームワーク",
    ],
    expectedKpis: [
      "新人・中途営業の独り立ちまでの立ち上げ期間",
      "商談フェーズ別の前進率・提案化率",
      "CRM記録率と営業会議のアクション決定件数",
    ],
    confirmedResultPlaceholder: `${PLACEHOLDER_BADGE} 実案件の定量成果（立ち上げ期間・提案化率推移等）は、対象顧客の確認・掲載許諾を得た一次データのみを公開前に反映します。`,
    customerVoicePlaceholder: `${PLACEHOLDER_BADGE} 経営層・営業マネージャーからのコメントを公開前に反映します。`,
    serviceHref: "/sales-enablement",
    serviceLabel: "営業組織づくり・研修を見る",
    solutionHref: "/solutions/b2b-sales-ai",
    solutionLabel: "法人営業チームのAI活用支援を見る",
    relatedColumnSlugs: [
      "sales-enablement-playbook-steps",
      "ai-consulting-fee-and-selection-guide",
    ],
    publishedAt: "2026-12-17",
  },
] as const;

export const SOLUTION_PAGES: readonly SolutionPageItem[] = [
  {
    slug: "b2b-sales-ai",
    kind: "テーマ別支援",
    href: "/solutions/b2b-sales-ai",
    metaTitle: "法人営業チームのAI活用支援・商談準備効率化",
    metaDescription:
      "法人営業の提案準備・顧客調査・商談後フォローにAIを組み込み、属人化解消と商談の質向上を支援。営業組織構築の知見と業務実装を統合し、現場定着まで伴走します。",
    h1: "法人営業チームのAI活用支援・商談準備効率化",
    lead:
      "営業組織構築の実務知見とAI業務実装を掛け合わせ、顧客調査・提案骨子作成・商談後フォロー・CRM記録を現場で回る仕組みへ整えます。",
    aiSummary:
      "株式会社WorkAsHobbyの法人営業向けAI活用支援は、BtoB営業組織が抱える「提案準備に時間がかかる」「商談品質が属人化している」「CRM入力やフォローが後回しになる」といった課題に特化した実装支援です。代表の営業・アライアンス・執行役員としての現場経験をもとに、営業プレイブックの整理とAIプロンプト・業務フローの組み込みを同時に行い、無理なく毎日使われる運用を定着させます。",
    uniqueContextTitle: "法人営業の現場でAI活用が止まりやすい理由と、WAHのアプローチ",
    uniqueContextPoints: [
      {
        title: "顧客ごとの文脈が複雑で、汎用プロンプトでは使えない",
        body: "法人営業では顧客の業種・決裁構造・過去のやり取りが毎回異なります。WAHは自社の提案資料・商談メモの型に合わせて入力設計を行い、そのまま顧客対応に使える出力品質へ調整します。",
      },
      {
        title: "営業現場は忙しく、操作が複雑な仕組みは3日で使われなくなる",
        body: "新しいツールを増やすのではなく、普段使っている議事録・メール・CRM・スプレッドシートの流れに組み込み、1回あたりの入力負担を最小化します。",
      },
      {
        title: "AI出力の誤り（ハルシネーション）が顧客信用に直結する",
        body: "金額・納期・約束事項・顧客固有の事実など「必ず営業担当者が確認すべき項目」をチェックリスト化し、品質とスピードを両立します。",
      },
    ],
    supportMenu: [
      {
        title: "商談前の顧客リサーチ・仮説整理の型化",
        body: "公開情報と社内既存情報から、初回ヒアリングで聞くべき論点と提案の切り口を短時間で整えるフローを構築します。",
      },
      {
        title: "提案書ドラフト・商談後フォロー文の生成連携",
        body: "商談メモから御礼メール・合意事項まとめ・次回提案骨子を一貫して作成し、フォロー漏れと作成工数を削減します。",
      },
      {
        title: "営業プレイブック×AIの同時定着",
        body: "トップ営業の思考プロセスをプロンプトとガイドへ落とし込み、新人・中堅メンバーの提案品質を底上げします。",
      },
    ],
    goodFit: [
      "法人営業チームが3名〜数十名規模で、提案準備や商談後作業の負荷を減らしたい企業",
      "AI導入と営業プロセスの標準化（属人化解消）を同時に進めたい企業",
    ],
    notGoodFit: [
      "営業リストへの大量自動スパム送信のみを目的とするケース",
      "商談記録や既存提案資料を一切共有できないケース",
    ],
    pricingNote:
      "AI実装支援の新規スタンダードは1業務・基本6か月で月額165,000円（税込）、初期費用550,000円（税込・一括払いで免除）。営業プレイブック設計を含む拡張支援は個別見積でご案内します。",
    faqs: [
      {
        question: "営業メンバーのITリテラシーにばらつきがあっても定着しますか？",
        answer:
          "はい。最もITに不慣れなメンバーを基準に手順と入力項目を絞り込み、実商談を使った伴走トレーニングで定着を図ります。",
      },
      {
        question: "顧客情報や機密データをAIに入力する際のセキュリティは大丈夫ですか？",
        answer:
          "学習オフ設定・法人向けプランの選定・マスキングルールなど、貴社の情報管理方針に沿った安全な利用ルールを着手前に定めます。",
      },
      {
        question: "まずは営業部の一部チームから小さく試すことはできますか？",
        answer:
          "可能です。まずは1業務・少人数チームで効果と使い勝手を検証し、型ができてから営業部全体へ展開する進め方を推奨しています。",
      },
    ],
    crossSolutionHref: "/solutions/tokyo-ai-consulting",
    crossSolutionLabel: "東京・首都圏の法人向けAI活用支援（対面相談対応）",
    crossSolutionSummary:
      "東京都品川区西五反田を拠点に、都内・首都圏での対面打ち合わせ・現地業務ヒアリングにも対応しています。",
    primaryServiceHref: "/ai",
    primaryServiceLabel: "AI活用支援の詳細を見る",
    relatedCaseSlugs: [
      "b2b-sales-ai-workflow",
      "sales-playbook-and-enablement",
      "backoffice-reporting-automation",
    ],
    relatedColumnSlugs: [
      "sales-enablement-playbook-steps",
      "ai-implementation-failure-patterns",
    ],
  },
  {
    slug: "tokyo-ai-consulting",
    kind: "地域別支援",
    href: "/solutions/tokyo-ai-consulting",
    metaTitle: "東京・首都圏の法人向けAI活用支援・業務改善コンサル",
    metaDescription:
      "東京都品川区西五反田拠点のWorkAsHobbyが、東京・首都圏の中堅・中小企業へ対面・オンライン併用でAI業務実装を支援。初回無料相談から現場定着まで伴走します。",
    h1: "東京・首都圏の法人向けAI活用支援・業務改善コンサルティング",
    lead:
      "東京都品川区西五反田を拠点に、都内（品川・渋谷・港・千代田・中央・新宿ほか）および首都圏の法人企業へ、対面ヒアリングとオンライン伴走を組み合わせたAI業務実装を提供します。",
    aiSummary:
      "株式会社WorkAsHobby（所在地：東京都品川区西五反田八丁目1番13号 5階）は、東京・首都圏の中堅・中小企業に向けて、対面での業務ヒアリング・現場確認とオンラインでの迅速な改善伴走を組み合わせた法人向けAI活用支援を提供しています。初回相談は無料。新規スタンダード（1業務の実装支援・基本6か月）は月額16万5,000円（税込）、初期費用55万円（税込・一括払いで免除）を標準条件としています。",
    uniqueContextTitle: "品川・五反田拠点だからこそできる、東京・首都圏企業向けの伴走体制",
    uniqueContextPoints: [
      {
        title: "対面での初回相談・現地業務ヒアリングに対応",
        body: "「まずは直接会って課題感や社内資料を見ながら相談したい」という経営者・責任者のニーズに応え、品川区西五反田拠点から東京都内・首都圏への訪問または対面ミーティングに対応しています。",
      },
      {
        title: "対面とオンラインのハイブリッドでスピードと安心感を両立",
        body: "初期の業務棚卸しや現場メンバー向けワークショップは対面で密度高く実施し、日々のチューニングや定例確認はオンラインで機動的に進める運用が可能です。",
      },
      {
        title: "中堅・中小企業の現場実態に合う1業務スタート設計",
        body: "大手コンサルのような高額・長期の構想策定ではなく、首都圏の事業会社がすぐ効果を確かめられる1業務の実装から着手し、費用対効果を見ながら段階展開できます。",
      },
    ],
    supportMenu: [
      {
        title: "東京・首都圏での対面／オンライン初回無料相談",
        body: "現在の業務フローやツール環境を伺い、AI活用の優先業務と現実的なスケジュール・費用感をその場で整理します。",
      },
      {
        title: "現地業務観察・元資料ヒアリングによる課題特定",
        body: "言語化されていない確認待ち・転記作業・紙やPDF混在フローまで現場目線で捉え、実装計画へ落とし込みます。",
      },
      {
        title: "現場定着ワークショップ・効果検証伴走",
        body: "担当者が普段の資料でAIを使いこなせるまで、実務研修・手順書作成・月次の改善見直しを一貫支援します。",
      },
    ],
    goodFit: [
      "東京都内・首都圏で、対面での安心感も重視しながらAI業務改善を進めたい経営者・責任者",
      "社内の具体的な資料・業務を見ながら優先順位を決めたい中堅・中小企業",
    ],
    notGoodFit: [
      "常駐派遣（毎日フルタイム出社）のみを前提とするご依頼",
    ],
    pricingNote:
      "新規スタンダード（1業務の実装支援／基本6か月）：月額165,000円（税込）、初期費用550,000円（税込・一括払いで免除）。東京都内・首都圏の訪問頻度に応じた交通費・個別要件は事前見積でご案内します。",
    faqs: [
      {
        question: "対面相談に対応できるエリアはどこまでですか？",
        answer:
          "東京都23区（品川・五反田周辺をはじめ渋谷・港・千代田・中央・新宿など）および神奈川・埼玉・千葉の首都圏主要エリアでの対面相談に対応しています。全国エリアもオンラインで同様に支援可能です。",
      },
      {
        question: "初回相談の段階で具体的な業務要件がまとまっていなくても大丈夫ですか？",
        answer:
          "はい。むしろ「どこからAIを使うべきか整理したい」という段階でのご相談が最も多く、ヒアリングを通じて優先業務を一緒に絞り込みます。",
      },
      {
        question: "品川区西五反田のオフィスでの打ち合わせや、自社への訪問は可能ですか？",
        answer:
          "いずれも事前に日程調整のうえ対応可能です。初回はオンラインで概要を伺い、業務棚卸し時に貴社へ訪問する進め方も多く選ばれています。",
      },
    ],
    crossSolutionHref: "/solutions/b2b-sales-ai",
    crossSolutionLabel: "法人営業チームのAI活用支援・商談準備効率化",
    crossSolutionSummary:
      "BtoB営業組織の提案準備・顧客調査・商談フォローに特化したAI業務実装アプローチをご覧いただけます。",
    primaryServiceHref: "/ai",
    primaryServiceLabel: "AI活用支援の詳細を見る",
    relatedCaseSlugs: [
      "backoffice-reporting-automation",
      "b2b-sales-ai-workflow",
      "sales-playbook-and-enablement",
    ],
    relatedColumnSlugs: [
      "ai-consulting-fee-and-selection-guide",
      "ai-implementation-failure-patterns",
    ],
  },
] as const;

export const COLUMN_ARTICLES: readonly ColumnArticle[] = [
  {
    slug: "ai-implementation-failure-patterns",
    category: "AI業務実装",
    publishedAt: "2026-12-17",
    updatedAt: "2026-12-17",
    readingMinutes: 5,
    metaTitle: "法人AI導入が個人利用止まりで終わる3つの原因と定着手順",
    metaDescription:
      "生成AIを導入しても業務が変わらない法人に共通する3つの原因を解説。対象業務の選び方、AIと人の確認境界、現場定着までの設計手順を実務目線で紹介します。",
    title: "法人AI導入が「個人利用止まり」で終わる3つの原因と、業務定着の設計手順",
    lead:
      "法人向け生成AIの契約や単発研修を実施したものの、「一部の社員がたまに使うだけ」「結局いつもの手作業に戻った」という相談が増えています。本記事では、現場定着を阻む3つの原因と、実務で使い続けられる仕組みへ変える設計手順を整理します。",
    summaryPoints: [
      "ツール契約や座学研修だけでは、既存の業務フローが変わらず個人利用止まりになりやすい",
      "最初の1業務は「頻度・負担・確認のしやすさ」の3軸で選ぶと手戻りが少ない",
      "AI生成の速さだけでなく「準備・確認・修正までの総工数」で効果を測ることが定着の鍵",
    ],
    sections: [
      {
        heading: "なぜ法人AI導入は「個人利用止まり」になりやすいのか",
        paragraphs: [
          "多くの企業で最初に行われるのは、AIツールのアカウント配布と全体向けの使い方研修です。しかし、日々の業務は「元資料の受け取り→加工・整理→上長や顧客への確認→修正→提出」という一連の流れで動いています。",
          "業務フローそのものを変えないまま個人の工夫に任せると、プロンプトを毎回ゼロから考える負担が発生し、繁忙期には従来の手作業へ戻ってしまいます。",
        ],
        bullets: [
          "原因1：対象業務が広すぎて、現場担当者が「今日どの仕事で使えばよいか」迷う",
          "原因2：AIの出力を誰がどの基準で確認・修正するか決まっておらず、不安から使われない",
          "原因3：出力の速さだけを見て、元資料の準備や手直しを含めた総作業負担を設計していない",
        ],
      },
      {
        heading: "最初の1業務を選ぶ3つの判断基準",
        paragraphs: [
          "全社一斉の大型導入よりも、まずは1つの具体的な業務で「毎日・毎週回る成功体験」をつくる方が社内展開は確実に進みます。選定時は次の3点を並べて比較するのが有効です。",
        ],
        bullets: [
          "繰り返し頻度が高いこと（週次・月次・商談ごとに必ず発生する業務）",
          "開始時の元資料と完成形のイメージが社内に実在すること",
          "AIの出力が適切かどうかを、担当者が短時間で検証できること",
        ],
        inlineLink: {
          prefix: "具体的な対象業務の整理方法や伴走ステップは、",
          label: "WorkAsHobbyのAI活用支援ページ",
          href: "/ai",
          suffix: "でも詳しくご紹介しています。",
        },
      },
      {
        heading: "現場で使い続けられる仕組みへ落とす4ステップ",
        paragraphs: [
          "対象業務を決めたら、プロンプトを単体で渡すのではなく「入力元の整理・共通の指示文・人が確認するチェック項目・引継ぎ手順」をセットで構築します。",
          "特に重要なのは、AIに100点を求めないことです。下書き・整理・抜け漏れ検知をAIに任せ、顧客への約束条件や最終判断は人が行う境界を明文化することで、現場の心理的負担が大きく下がります。",
        ],
        inlineLink: {
          prefix: "営業現場での具体的な業務組み込みイメージは、",
          label: "法人営業の提案準備・商談フォローAI支援モデル",
          href: "/cases/b2b-sales-ai-workflow",
          suffix: "をご参照ください。",
        },
      },
      {
        heading: "まとめ：自社だけで進めにくい場合は「1業務の実装伴走」から",
        paragraphs: [
          "AI導入の成否は、高価なツールを選ぶことではなく、普段の業務資料と確認プロセスに組み込めるかで決まります。社内で設計や手順書化に割ける時間が限られている場合は、最初の1業務を外部の実装パートナーと一緒に形にし、社内に型を残す進め方が再現性の高い選択肢です。",
        ],
        inlineLink: {
          prefix: "どの業務から着手すべきか迷われている場合は、",
          label: "初回無料相談フォーム",
          href: "/contact",
          suffix: "よりお気軽にご相談ください。",
        },
      },
    ],
    faqs: [
      {
        question: "社内向けAI研修を実施した直後でも、業務実装の相談は意味がありますか？",
        answer:
          "はい。研修で基礎知識が入った直後は、特定の業務へ落とし込むのに最も適したタイミングです。研修内容を日々の業務手順へ接続する支援が可能です。",
      },
      {
        question: "最初の1業務はどのくらいの期間で現場定着を目指しますか？",
        answer:
          "対象業務の複雑さにもよりますが、業務棚卸し・実装・試行・手順書整備・効果検証までを含め、基本6か月で自走状態をつくる設計を標準としています。",
      },
    ],
    relatedServiceHref: "/ai",
    relatedServiceLabel: "AI活用支援（AI業務実装・コンサルティング）",
    relatedCaseSlug: "b2b-sales-ai-workflow",
    relatedSolutionHref: "/solutions/b2b-sales-ai",
    relatedSolutionLabel: "法人営業チームのAI活用支援",
  },
  {
    slug: "ai-consulting-fee-and-selection-guide",
    category: "支援会社選び・費用",
    publishedAt: "2026-12-17",
    updatedAt: "2026-12-17",
    readingMinutes: 6,
    metaTitle: "法人向けAI活用支援・業務コンサルの選び方と費用相場",
    metaDescription:
      "法人向けAI活用支援・業務コンサルの支援タイプ別比較、費用構造の見方、契約前に確認すべき5つのチェック項目を整理。失敗しないパートナー選定の基準を解説します。",
    title: "法人向けAI活用支援・業務コンサルの選び方と費用相場：契約前に確認すべき5つの基準",
    lead:
      "AI活用の外部支援会社には、研修会社・ツール導入ベンダー・大手戦略コンサル・業務実装パートナーなど複数のタイプがあり、費用体系も大きく異なります。本記事では、中堅・中小企業が自社に合う支援先を選ぶための比較軸と確認ポイントを整理します。",
    summaryPoints: [
      "支援先は「何を納品物・ゴールとするか（研修／構想／ツール設定／業務実装）」で明確に分かれる",
      "料金比較では月額だけでなく、初期費用・対象業務数・契約期間・追加費用の条件を揃えて見る",
      "契約前に「完成条件」「自社側の作業負担」「引継ぎ範囲」を確認することでミスマッチを防げる",
    ],
    sections: [
      {
        heading: "AI支援会社の4タイプと、自社課題との相性",
        paragraphs: [
          "外部パートナー選びで最も多い失敗は、「現場で動く業務の仕組みが欲しいのに、座学研修や構想レポート中心の会社に依頼してしまう」という目的と手段のズレです。",
          "まず自社がいま求めているのが「知識習得」「構想策定」「システム開発」「特定業務の実装と定着」のどれかを切り分ける必要があります。",
        ],
        inlineLink: {
          prefix: "支援タイプ別の具体的な違いは、",
          label: "WorkAsHobbyが選ばれる理由（他社タイプ比較）",
          href: "/why-wah",
          suffix: "に一覧でまとめています。",
        },
      },
      {
        heading: "料金体系で確認すべき4つのポイント",
        paragraphs: [
          "法人向けAI活用支援の費用は、月額顧問型・業務単位の伴走型・個別開発見積型の大きく3つに分かれます。見積書を受け取ったら、表面の月額だけでなく次の4点を確認してください。",
        ],
        bullets: [
          "対象範囲：何業務の実装・どの成果物（手順書・引継ぎ資料含む）まで含まれるか",
          "初期費用と支払条件：初期費用の有無、一括払い時の条件、分割可否と手数料負担",
          "契約期間と更新条件：最低契約期間（例：基本6か月など）と期間満了後の扱い",
          "外部ツール実費・追加開発の線引き：どの作業から別途見積になるか",
        ],
        inlineLink: {
          prefix: "WorkAsHobbyの標準料金（新規スタンダード：月額16万5,000円税込・基本6か月等）の詳細は、",
          label: "サービス・料金案内ページ",
          href: "/services",
          suffix: "でご確認いただけます。",
        },
      },
      {
        heading: "初回商談で必ず確認したい5つの質問リスト",
        paragraphs: [
          "良いパートナーほど、できることだけでなく「向いていないケース」や「顧客側で必要な協力」を率直に伝えてくれます。初回相談では以下を質問するのがおすすめです。",
        ],
        bullets: [
          "1. 「使える状態」の完成条件をどのように定義し、何の指標で効果を確認するか",
          "2. 導入だけでなく、現場担当者が自走できる手順書・引継ぎ資料まで作るか",
          "3. 自社側の担当者には毎週どれくらいの時間・協力が必要か",
          "4. 既存ツール（Google WorkspaceやMicrosoft 365等）を前提に設計できるか",
          "5. オンラインだけでなく、必要に応じた対面ヒアリングに対応できるか",
        ],
        inlineLink: {
          prefix: "東京・首都圏での対面相談にも対応した伴走体制については、",
          label: "東京・首都圏の法人向けAI活用支援ページ",
          href: "/solutions/tokyo-ai-consulting",
          suffix: "をご覧ください。",
        },
      },
    ],
    faqs: [
      {
        question: "相見積もりや情報収集の段階でも相談できますか？",
        answer:
          "はい。他社比較の段階でも、対象業務の優先順位や標準条件・見積の前提を整理するためにお話しいただけます。",
      },
      {
        question: "月額費用以外に追加費用が発生するのはどんなケースですか？",
        answer:
          "対象業務の追加、期間変更、専用API連携や個別開発、外部SaaSの契約実費などが該当します。着手前に範囲と見積を明示し、無断で追加請求することはありません。",
      },
    ],
    relatedServiceHref: "/services",
    relatedServiceLabel: "サービス一覧・標準料金案内",
    relatedCaseSlug: "backoffice-reporting-automation",
    relatedSolutionHref: "/solutions/tokyo-ai-consulting",
    relatedSolutionLabel: "東京・首都圏の法人向けAI活用支援",
  },
  {
    slug: "sales-enablement-playbook-steps",
    category: "営業組織構築",
    publishedAt: "2026-12-17",
    updatedAt: "2026-12-17",
    readingMinutes: 5,
    metaTitle: "属人化した法人営業を仕組み化する手順とAI活用の進め方",
    metaDescription:
      "特定のトップ営業に依存する組織から脱却するための営業プレイブック設計、CRM/KPI運用、AIによる商談準備・フォロー効率化の進め方を実務ステップで解説します。",
    title: "属人化した法人営業を仕組み化する手順：プレイブック設計とAI活用の進め方",
    lead:
      "BtoB企業では、営業メンバーが増えてきたタイミングで「トップ営業のやり方が言語化されていない」「新人育成に時間がかかりすぎる」という壁に直面します。本記事では、営業の型づくりとAI活用を組み合わせて再現性を高める実務ステップを紹介します。",
    summaryPoints: [
      "営業マニュアルが読まれない原因は「抽象論で長すぎる」「商談の判断基準が書かれていない」こと",
      "商談フェーズごとのヒアリング観点と次アクション条件を1枚に絞ると現場で使われやすい",
      "営業の型を言語化したうえでAIを組み込むと、提案準備の品質とスピードが同時に底上げされる",
    ],
    sections: [
      {
        heading: "営業の属人化が起きる構造と、最初に整理すべき3要素",
        paragraphs: [
          "トップ営業は「顧客のどの発言を聞いたら次に何を深掘りするか」「どの条件が揃ったら提案に進むか」を頭の中で判断しています。この暗黙知を放置したまま案件数だけ増やすと、メンバーごとの受注率格差が拡大します。",
          "まずは立派な分厚いマニュアルを作るのではなく、次の3要素だけを実際の商談から抽出します。",
        ],
        bullets: [
          "ターゲット適合基準（自社が価値を出せる企業／見送るべき条件）",
          "初回商談で確認すべき必須ヒアリング項目（5〜7個）",
          "商談後のフォロー手順とCRMに必ず残す記録項目",
        ],
        inlineLink: {
          prefix: "営業プレイブック設計からCRM・育成定着までの支援範囲は、",
          label: "営業組織づくり・研修ページ",
          href: "/sales-enablement",
          suffix: "に詳しく記載しています。",
        },
      },
      {
        heading: "プレイブックとAI活用を同時に進めるメリット",
        paragraphs: [
          "営業の型と言語化された質問集があると、それをそのままAIの指示文（プロンプト）の前提条件として活用できます。逆に、型がないままAIだけを導入すると、メンバーごとにバラバラな提案書が量産されてしまいます。",
          "「商談の型をつくる→その型に沿ってAIが事前リサーチ・提案骨子・議事まとめを支援する」という順序で設計すると、経験の浅いメンバーでも一定水準以上の準備で商談に臨めるようになります。",
        ],
        inlineLink: {
          prefix: "法人営業チーム向けのAI組み込みアプローチは、",
          label: "法人営業チームのAI活用支援ページ",
          href: "/solutions/b2b-sales-ai",
          suffix: "および",
        },
      },
      {
        heading: "形骸化を防ぐ振り返りサイクルのつくり方",
        paragraphs: [
          "仕組みは作って終わりではなく、商談現場の変化に合わせて更新し続ける必要があります。週次または隔週の営業会議で「受注・失注の1件だけを取り上げ、プレイブックやAIテンプレートのどこを直せば次は良くなるか」を15分で確認する習慣をつくると、組織に知見が蓄積します。",
        ],
        inlineLink: {
          prefix: "具体的な営業仕組み化の支援モデルは、",
          label: "法人営業プロセスの仕組み化・定着支援モデル",
          href: "/cases/sales-playbook-and-enablement",
          suffix: "をご覧ください。",
        },
      },
    ],
    faqs: [
      {
        question: "営業メンバーが5名以下の小規模チームでも仕組み化は早すぎませんか？",
        answer:
          "むしろ3〜10名規模のうちに型を整えておくことで、今後の採用・オンボーディングやAI導入の立ち上がりが格段にスムーズになります。",
      },
    ],
    relatedServiceHref: "/sales-enablement",
    relatedServiceLabel: "営業組織づくり・研修（Sales Enablement）",
    relatedCaseSlug: "sales-playbook-and-enablement",
    relatedSolutionHref: "/solutions/b2b-sales-ai",
    relatedSolutionLabel: "法人営業チームのAI活用支援",
  },
] as const;

export const TOP_FAQS: readonly FaqItem[] = [
  {
    question: "AI活用支援の料金目安と契約期間、初期費用の条件を教えてください。",
    answer:
      "2026年12月8日以降の新規スタンダード（1業務の実装支援／基本6か月）は、月額165,000円（税込）、初期費用550,000円（税込・一括払いの場合は免除）を標準条件としています。カード分割にも対応しています（分割手数料は先方負担）。対象業務の追加や個別開発が必要な場合は、着手前に見積書でご案内します。",
  },
  {
    question: "社内にAIの詳しい担当者やエンジニアがいなくても依頼できますか？",
    answer:
      "はい、問題ありません。普段お使いの資料や業務の流れをお聞かせいただくところから、どの業務を優先すべきか、AIと人の確認範囲をどう分けるかを一緒に整理して進めます。",
  },
  {
    question: "すでに導入しているツールや単発研修との違いは何ですか？",
    answer:
      "ツール紹介や一般的な座学研修で終わらせず、貴社の実業務データ・確認手順・引継ぎ資料まで組み込んで「現場の担当者が毎日使い続けられる状態」をつくる点が大きな違いです。",
  },
  {
    question: "発注側ではどの程度の作業時間や社内体制が必要ですか？",
    answer:
      "対象業務の元資料のご共有と、定例での方針確認・現場での試用フィードバックにご協力いただきます。日々の構築や手順整備はWorkAsHobbyが主導し、現場負担が過大にならない役割分担を着手前に合意します。",
  },
  {
    question: "対応エリアは全国ですか？対面での打ち合わせも可能ですか？",
    answer:
      "全国オンライン対応に加え、東京都品川区西五反田の拠点から東京都内・首都圏での対面相談・現地業務ヒアリングにも対応しています。",
  },
  {
    question: "成果はどのように確認しますか？契約すれば必ず売上が上がる保証はありますか？",
    answer:
      "事例の効果を他社の保証や売上約束としてお伝えすることは行っていません。その代わり、着手前に「準備・確認・修正までの総作業時間」「手戻り件数」「商談準備時間」などの確認指標を合意し、実務の変化を一緒に検証・改善します。",
  },
] as const;

export const SITE_META_BASE = {
  siteName: SITE_NAME,
  siteUrl: SITE_URL,
  company: COMPANY,
} as const;

export function getCaseStudyBySlug(slug: string): CaseStudyItem | undefined {
  return CASE_STUDIES.find((item) => item.slug === slug);
}

export function getColumnBySlug(slug: string): ColumnArticle | undefined {
  return COLUMN_ARTICLES.find((item) => item.slug === slug);
}

export function getServiceBySlug(
  slug: ServiceOverview["slug"],
): ServiceOverview {
  const found = SERVICES_DATA.find((item) => item.slug === slug);
  if (!found) {
    throw new Error(`Unknown service slug: ${slug}`);
  }
  return found;
}

export function getSolutionBySlug(
  slug: SolutionPageItem["slug"],
): SolutionPageItem {
  const found = SOLUTION_PAGES.find((item) => item.slug === slug);
  if (!found) {
    throw new Error(`Unknown solution slug: ${slug}`);
  }
  return found;
}
