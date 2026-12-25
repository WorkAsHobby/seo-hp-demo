import {
  organizationJsonLd,
  serviceJsonLd,
  type JsonLdNode,
  type SimpleFaq,
} from "@/lib/json-ld";
import type { SeoMeta, ServiceSpec } from "@/lib/site-spec";

export const CONCEPT_PREVIEW_PATH = "/concept-preview/";

/**
 * /concept-preview/ 画面表示および site-spec.yaml と一致する法人名表記。
 */
export const CONCEPT_PREVIEW_ORG_LEGAL_NAME = "株式会社WorkAsHobby";

export const CONCEPT_PREVIEW_META: SeoMeta = {
  title: "AIの右腕 | 本業の業績と、利益構造を変える。",
  description:
    "売上と利益に効く仕事を選び、AIを御社の業務に組み込む「AIの右腕」（株式会社WorkAsHobby）の支援内容・導入事例8社・進め方・サービスと料金・よくある質問・会社紹介のご案内です。",
  h1: "本業の業績と、利益構造を変える。",
};

export const CONCEPT_PREVIEW_OFFICIAL_LINKS = {
  contact: "https://workashobby.com/contact?service=ai",
  legal: "https://workashobby.com/legal",
  privacy: "https://workashobby.com/privacy",
} as const;

export interface HeroMetricItem {
  readonly label: string;
  readonly beforeAfter: string;
  readonly detail: string;
  readonly industry: string;
}

export const CONCEPT_PREVIEW_HERO_METRICS: readonly HeroMetricItem[] = [
  {
    label: "営業まわりの外注体制",
    beforeAfter: "約15名 → 約2名",
    detail: "同業務の固定費を約1/10へ圧縮",
    industry: "SNSマーケティング支援",
  },
  {
    label: "店舗の経営数字確認",
    beforeAfter: "毎日約1時間 → 5〜10分",
    detail: "経営管理ダッシュボード導入（3か月時点）",
    industry: "店舗事業・Web広告代理店",
  },
  {
    label: "LP・営業資料の制作期間",
    beforeAfter: "1ヶ月以上 → 1週間未満",
    detail: "外注費110万円→月数万円で社内完結",
    industry: "広告・マーケティング支援",
  },
  {
    label: "3か月分の広告レポート更新",
    beforeAfter: "20〜30時間 → 30分〜1時間",
    detail: "複数媒体の自動更新フローを構築",
    industry: "Web広告運用事業",
  },
];

export interface SafetyStandardItem {
  readonly number: string;
  readonly title: string;
  readonly description: string;
}

export const CONCEPT_PREVIEW_SAFETY_STANDARDS: readonly SafetyStandardItem[] = [
  {
    number: "01",
    title: "現行業務と元資料の棚卸し",
    description:
      "普段お使いのチャット・シート・提案資料を起点に、売上や利益への影響が大きい業務から着手順位を決めます。",
  },
  {
    number: "02",
    title: "AI学習オフとアカウント権限分離",
    description:
      "法人向けプランやAPIの学習オフ設定・データ保持方針を着手前に確認し、業務単位で参照範囲を分離します。",
  },
  {
    number: "03",
    title: "社外送信・決裁前の人確認ゲート",
    description:
      "顧客への連絡や金額・契約の確定など誤りが許されない工程は、必ず担当者が内容を確認・承認する設計にします。",
  },
  {
    number: "04",
    title: "手順書整備と現場での自走定着",
    description:
      "特定の担当者に依存しない操作手順書と確認チェック基準を残し、支援終了後も社内で回し続けられる状態へ整えます。",
  },
];

export interface AudienceBarrierItem {
  readonly number: string;
  readonly tag: string;
  readonly title: string;
  readonly description: string;
}

export const CONCEPT_PREVIEW_AUDIENCE_BARRIERS: readonly AudienceBarrierItem[] = [
  {
    number: "01",
    tag: "定着の壁",
    title: "生成AIを契約・研修しても、個人利用で止まる",
    description:
      "一部のメンバーが調べ物や文章作成に使うだけで終わり、会社全体の業務フローや処理時間には変化が出ない。",
  },
  {
    number: "02",
    tag: "体制の壁",
    title: "現場のリソースが足りず「学んで終わり」になる",
    description:
      "経営者も現場責任者も通常業務で手一杯。助言だけの顧問や研修では、実際に手を動かして仕組みへ落とす担当がいない。",
  },
  {
    number: "03",
    tag: "コストの壁",
    title: "外注費や手作業が膨らみ、本業に時間を使えない",
    description:
      "リスト作成、集計、資料制作、進行確認に人手と固定費を取られ、商品磨きや顧客対応に十分な時間とお金を回せない。",
  },
];

export type CaseDiagramKey =
  | "sales-automation"
  | "store-dashboard"
  | "lp-production-ai"
  | "discord-tiktok-ops";

export interface CaseMetricHighlight {
  readonly label: string;
  readonly before: string;
  readonly after: string;
  readonly subnote?: string;
}

export interface ConceptCaseStudy {
  readonly id: string;
  readonly number: string;
  readonly disclosure: "named" | "anonymized";
  readonly clientLabel: string;
  readonly personLabel?: string;
  readonly industryScale: string;
  readonly headline: string;
  readonly metrics: readonly CaseMetricHighlight[];
  readonly problemQuote: string;
  readonly builtSystem: string;
  readonly outcomePoints: readonly string[];
  readonly voiceQuote: string;
  readonly sourceNote: string;
  readonly anonymizationNote?: string;
  readonly diagramKey?: CaseDiagramKey;
  readonly diagramCaption?: string;
}

export const CONCEPT_PREVIEW_NAMED_CASES: readonly ConceptCaseStudy[] = [
  {
    id: "case-01",
    number: "01",
    disclosure: "named",
    clientLabel: "株式会社ADDICT ONE",
    personLabel: "代表取締役 亘理 修司様",
    industryScale: "SNSマーケティング支援・TikTok運用代行（法人・複数外注体制）",
    headline: "営業まわりの半自動化で外注体制を約15名から約2名へ、固定費を約1/10へ圧縮",
    metrics: [
      {
        label: "営業まわりの外注体制",
        before: "約15名",
        after: "約2名",
      },
      {
        label: "同業務範囲の固定費",
        before: "複数外注費",
        after: "約1/10",
        subnote: "数万円台へ圧縮",
      },
      {
        label: "動画編集コスト",
        before: "3,000円",
        after: "500円",
      },
    ],
    problemQuote:
      "「自社だけじゃうまくできなかったり、ツールを作ろうとしても形にならず時間がすごくかかっていた。6社ほど説明会や無料相談で話を聞いたが、『なんでもできます』という会社が多かった」",
    builtSystem:
      "営業まわりの自動リスト化・フォーム送信運用フロー（約5万社規模リスト管理）、TikTok分析・SEO支援、チャットでの随時伴走。",
    outcomePoints: [
      "営業まわりの外注体制を約15名から約2名へ縮小",
      "同業務範囲の固定費を約1/10（数万円台）へ圧縮",
      "動画編集コストを3,000円から500円へ改善",
      "集客・営業・CSの定常業務がほぼ半自動で動く状態へ移行",
    ],
    voiceQuote:
      "「『なんでもできます』ではなく、うちの会社のボトルネックや課題から汲み取って提案してくれる。今までAI顧問やAIコンサルに依頼して失敗した人こそ、一度相談してみてほしいです。」",
    sourceNote: "出典：公開インタビュー動画・公式LP掲載実績（ご本人申告）",
    diagramKey: "sales-automation",
    diagramCaption: "構築した仕組みのイメージ図（営業リスト管理〜確認つき送信運用フロー）",
  },
  {
    id: "case-02",
    number: "02",
    disclosure: "named",
    clientLabel: "SUGGEST株式会社",
    personLabel: "代表取締役 小林 英樹様",
    industryScale: "店舗事業（パーソナルジム・ピラティス・整体）＋Web広告代理店事業",
    headline: "複数店舗の経営数字をダッシュボード化し、毎日の確認時間を約1時間から5〜10分へ短縮",
    metrics: [
      {
        label: "売上・稼働率・費用の確認時間",
        before: "毎日約1時間",
        after: "5〜10分",
        subnote: "導入3か月時点",
      },
    ],
    problemQuote:
      "「店舗組織でAIによる業務効率化が進まず、AI研修を探していたが、経営者も現場マネージャーもリソースが取れない。一般的な顧問だと『学んで終わり』になりやすいと感じていた」",
    builtSystem:
      "店舗の経営管理ダッシュボード（売上・稼働率・費用・体験来店/入会状況を一元集計）、新規体験通知Bot、あいまいな要望からの要件定義〜伴走実装。",
    outcomePoints: [
      "導入3か月時点で、店舗の売上・稼働率・費用の確認時間が毎日約1時間から5〜10分へ短縮",
      "新規体験の予約・来店状況がBotで自動通知される運用へ改善",
      "経営者の曖昧な構想から要件を言語化し、現場で動く仕組みまで実装",
    ],
    voiceQuote:
      "「一般的な顧問とは違って、担当者の方自身も手を動かしていただける。私がふわっと伝えたこともしっかり要件定義して進めてくださるので、不安がなく進められています。」",
    sourceNote: "出典：導入インタビュー（導入3か月時点・ご本人了承済・ご本人申告）",
    diagramKey: "store-dashboard",
    diagramCaption: "構築した仕組みのイメージ図（店舗別経営管理ダッシュボード＆体験通知Bot）",
  },
  {
    id: "case-03",
    number: "03",
    disclosure: "named",
    clientLabel: "株式会社リアライザ",
    personLabel: "CMO顧問 佐々木 邦暢様",
    industryScale: "広告・マーケティング・営業支援（導入企業・CMO顧問）",
    headline: "外注費110万円・1ヶ月以上かかったLP・営業資料制作を、1週間未満で社内完結できる体制へ",
    metrics: [
      {
        label: "LP・営業資料の制作リードタイム",
        before: "1ヶ月〜1ヶ月半",
        after: "1週間未満",
      },
      {
        label: "LP・営業資料の外注費",
        before: "合計110万円（税込）",
        after: "月数万円のAI利用料",
        subnote: "社内完結体制へ移行",
      },
    ],
    problemQuote:
      "「以前はLP制作と営業資料制作に合計110万円（税込）の外注費がかかり、完成まで1ヶ月〜1ヶ月半かかっていた。一般的なAIコンサルだと『実務では動いても本番環境で使えない』不安があった」",
    builtSystem:
      "自社ノウハウを学習させたLP・営業資料制作AIワークフロー、既存システムの保守・エラー対応AI自動化、スマホから完結できる業務指示動線。",
    outcomePoints: [
      "LP・営業資料の制作リードタイムを1ヶ月〜1ヶ月半から1週間未満へ短縮",
      "合計110万円（税込）かかっていた外注費を、月数万円のAI利用料で社内完結",
      "既存システムの保守・エラー対応にかかる保守費用も削減",
    ],
    voiceQuote:
      "「以前まで外注費として110万円かけていた制作が、月数万円のAI利用料だけで回せるようになったのは非常に感動的です。やり方を型にはめるのではなく、自社のやり方に合うAIと仕組みを提案してくれる安心感があります。」",
    sourceNote: "出典：ご本人執筆体験記・公式LP掲載実績（ご本人申告）",
    diagramKey: "lp-production-ai",
    diagramCaption: "構築した仕組みのイメージ図（自社ノウハウ連携LP・営業資料AI制作フロー）",
  },
];

export const CONCEPT_PREVIEW_ANONYMIZED_CASES: readonly ConceptCaseStudy[] = [
  {
    id: "case-04",
    number: "04",
    disclosure: "anonymized",
    clientLabel: "SNS運用代行会社",
    industryScale: "TikTok運用代行（取引社数60社超→100社規模へ拡大中）",
    headline: "毎朝Discord自動納期通知と投稿実績の自動収集で、人力作業を半分以上削減",
    metrics: [
      {
        label: "進行管理・確認の人力作業",
        before: "全件手作業",
        after: "半分以上削減",
      },
      {
        label: "対応可能な取引規模",
        before: "30〜40社で限界",
        after: "60社超→100社目前",
        subnote: "少人数で回る体制へ",
      },
    ],
    problemQuote:
      "取引先が30〜40社を超えたあたりから、人力での進行管理・納期追い・投稿確認に限界を感じていた。",
    builtSystem:
      "外部動画編集者への毎朝Discord自動納期通知システム、TikTok投稿実績の自動収集・管理ダッシュボード、投稿間隔アラート、動画編集フロー再設計。",
    outcomePoints: [
      "人力で行っていた進行管理・確認作業が確実に半分以上減少",
      "取引社数60社超・100社目前の拡大フェーズを少人数で回せる体制へ",
    ],
    voiceQuote:
      "「30〜40社あたりから人力では限界だったが、作業の半分以上がなくなって仕組みとして回りやすくなった。頻繁に連携を取りながら進めてくれるのが一番助かっています。」",
    sourceNote: "出典：導入企業インタビュー記録（ご本人申告）",
    anonymizationNote: "※社名・お名前は公開確認中のため業種表記としています。",
    diagramKey: "discord-tiktok-ops",
    diagramCaption: "構築した仕組みのイメージ図（Discord毎朝納期通知＆TikTok実績自動収集）",
  },
  {
    id: "case-05",
    number: "05",
    disclosure: "anonymized",
    clientLabel: "マーケティング支援・スクール運営会社",
    industryScale: "マーケティング支援・オンラインスクール運営（法人）",
    headline: "会員サイト構築とチーム個別伴走で、メンバー全員が現場でAI実装できる自走体制へ",
    metrics: [
      {
        label: "社内のAI活用段階",
        before: "チャット個人利用止まり",
        after: "チーム全員が現場実装・自走",
      },
    ],
    problemQuote:
      "LPや台本づくりでチャットとしてAIを使う段階にとどまり、「このままでは周囲に置いていかれる」と危機感を持っていた。開発なら数百万円・顧問なら月30万円のイメージで踏み出しにくかった。",
    builtSystem:
      "受講生が教材に沿ってAIに相談できる会員サイト構築・自社環境への引き渡し、セミナー申込データの自動転記、チームメンバーへの個別実装伴走。",
    outcomePoints: [
      "代表本人だけでなくチームメンバーが「知っている」から「現場で実装し、自分で考えて使いこなせる」状態へ自走化",
      "経営者がAI操作に追われず、意思決定・次の投資判断に時間を使える体制へ",
    ],
    voiceQuote:
      "「僕が使いこなすというより、チームのメンバーが『知っている』ではなく『使える状態』になったのが一番大きい。意図を汲んでどんどん提案し、巻き取ってくれる推進力がすごい。」",
    sourceNote: "出典：導入企業インタビュー記録（ご本人発言）",
    anonymizationNote: "※社名・お名前は公開確認中のため業種表記としています。",
  },
  {
    id: "case-06",
    number: "06",
    disclosure: "anonymized",
    clientLabel: "Web広告運用事業（個人事業主）",
    industryScale: "複数案件のWeb広告運用支援（個人事業主）",
    headline: "複数媒体・3か月分の広告レポート更新を約20〜30時間から30分〜1時間へ圧縮",
    metrics: [
      {
        label: "3か月分の広告レポート更新",
        before: "約20〜30時間",
        after: "30分〜1時間",
      },
    ],
    problemQuote:
      "複数案件の3か月分広告レポート更新や日々の集計・運用作業に膨大な手作業時間がかかり、独力では自動化までたどり着けなかった。",
    builtSystem:
      "複数媒体・3か月分の広告レポート自動更新フロー、朝までに集計・下準備が完了する自動化環境。",
    outcomePoints: [
      "初手で約20〜30時間かかっていた3か月分の広告レポート更新が30分〜1時間に短縮",
      "朝起きた時点で集計と下準備が終わっている業務環境を実現",
    ],
    voiceQuote:
      "「朝起きたらある程度仕事が終わっている状態まで作れました。最初の初手で20〜30時間かかっていた作業が30分〜1時間になり、時間を大きく買えています。」",
    sourceNote: "出典：導入企業ヒアリング記録（ご本人申告）",
    anonymizationNote: "※社名・お名前は公開確認中のため業種表記としています。",
  },
  {
    id: "case-07",
    number: "07",
    disclosure: "anonymized",
    clientLabel: "Web広告代理店",
    industryScale: "Web広告運用・クリエイティブ制作代理店（法人）",
    headline: "開発系AIエージェントを広告実務へ組み込み、コピー・制作・情報整理を少人数で運用",
    metrics: [
      {
        label: "日々の代理店実務",
        before: "属人的な手作業が蓄積",
        after: "AIエージェント連携で少人数運用",
      },
    ],
    problemQuote:
      "広告コピー検討・クリエイティブ制作・情報整理・入稿管理など、日々の代理店業務が属人的に積み上がっていた。",
    builtSystem:
      "開発系AIエージェントを日々の広告実務（コピー案・クリエイティブ構成・情報整理・タスク管理・Google分析連携）に組み込んだ社内業務フロー。",
    outcomePoints: [
      "日々の広告コピー検討・クリエイティブ制作・情報整理の自動化範囲が拡大",
      "少人数でも複数案件をスムーズに回せる実務体制へ移行",
    ],
    voiceQuote:
      "「日々の実務でAIエージェントを使えるようになり、作業の進め方が大きく変わりました。使いこなせることが増えるにつれて、毎日の仕事がスムーズになっています。」",
    sourceNote: "出典：公式LP掲載実績・導入企業ヒアリング記録（ご本人申告）",
    anonymizationNote: "※社名・お名前は公開確認中のため業種表記としています。",
  },
  {
    id: "case-08",
    number: "08",
    disclosure: "anonymized",
    clientLabel: "ショート動画制作・SNS支援会社",
    industryScale: "ショート動画制作・SNS支援（法人）",
    headline: "コードベース動画生成の社内化とスマホ遠隔指示で、外出先からも業務が進む体制へ",
    metrics: [
      {
        label: "動画制作・現場業務の進め方",
        before: "PC張り付きの手作業中心",
        after: "動画制作社内完結＆スマホ遠隔指示",
      },
    ],
    problemQuote:
      "動画制作・編集や現場の検品・資料作成が手作業中心で、PCの前に張り付かないと仕事が進まない状態だった。",
    builtSystem:
      "コードベース動画生成によるショート動画制作の社内化フロー、在庫検品アプリ、スマートフォンから遠隔で業務・資料作成を指示できるAI環境。",
    outcomePoints: [
      "ショート動画制作を社内で完結できる制作フローを確立",
      "移動中や外出先でもスマホから遠隔で仕事や資料作成が進む体制へ",
    ],
    voiceQuote:
      "「ショート動画の制作も社内で回せるようになりました。スマホから作業を指示できるようになって、遠隔で仕事や資料作成が進むのが本当に快適です。」",
    sourceNote: "出典：導入企業ヒアリング記録（ご本人発言）",
    anonymizationNote: "※社名・お名前は公開確認中のため業種表記としています。",
  },
];

export interface ServiceDomainCard {
  readonly number: string;
  readonly tag: string;
  readonly title: string;
  readonly summary: string;
  readonly deliverables: readonly string[];
  readonly href: string;
}

export const CONCEPT_PREVIEW_SERVICE_DOMAINS: readonly ServiceDomainCard[] = [
  {
    number: "01",
    tag: "主軸支援",
    title: "AI業務実装支援",
    summary:
      "普段お使いの資料・手順を棚卸しし、売上や利益に効く業務から実務テンプレート・業務連携・確認ルール・現場定着まで一貫伴走します。",
    deliverables: [
      "優先業務の整理・設計書",
      "実務テンプレート・ツール連携",
      "操作手順書・自走引継ぎ",
    ],
    href: "/service/ai/",
  },
  {
    number: "02",
    tag: "業務自動化",
    title: "AIエージェント・業務自動化システム構築",
    summary:
      "Chatwork・Slack・メール・スプレッドシート・CRM・広告データの定期取得・自動通知・集計・一次仕分けを、人の確認承認つきで安全に実装します。",
    deliverables: [
      "定期取得・自動通知フロー",
      "人の確認承認・例外停止設計",
      "監視・運用保守マニュアル",
    ],
    href: "/service/ai-agent/",
  },
  {
    number: "03",
    tag: "社内定着",
    title: "社内定着・実務スキル内製化支援",
    summary:
      "一般講座で終わらせず、自社の実務データを使ったプロンプト・スキル設計、情報管理ルール整備、チーム向け伴走演習で社内自走を立ち上げます。",
    deliverables: [
      "部門別・実務準拠スキル集",
      "判断境界・情報管理ルール",
      "推進担当者向け自走演習",
    ],
    href: "/service/ai-enablement/",
  },
];

export interface OtherBusinessItem {
  readonly number: string;
  readonly target: string;
  readonly title: string;
  readonly summary: string;
}

export const CONCEPT_PREVIEW_OTHER_BUSINESSES: readonly OtherBusinessItem[] = [
  {
    number: "02",
    target: "企業向け",
    title: "営業組織づくり・研修",
    summary:
      "商談の進め方、営業管理、育成の運用を整理。手順書や研修を通じて、担当者の経験をチームで使える仕組みにします。",
  },
  {
    number: "03",
    target: "企業向け",
    title: "副業人材マッチング・BPO",
    summary:
      "必要な人材像と任せたい業務を整理し、実務経験のある副業人材へつなぐ。人材マッチングと業務の支援で、チームの実行力を補います。",
  },
  {
    number: "04",
    target: "個人向け",
    title: "副業支援プログラム",
    summary:
      "実務経験を会社の外で活かすための3か月プログラム。強みの整理、副業の設計、受注を目指した提案・面談を実践しながら学びます。",
  },
];

export const CONCEPT_PREVIEW_FAQS: readonly SimpleFaq[] = [
  {
    question: "何をAI化するか決まっていなくても、相談できますか？",
    answer:
      "いまの業務を伺い、どの仕事から変えるかを整理します。社内に実装担当者がいない場合も、スタンダード・プロで業務への導入を支援します。",
  },
  {
    question: "社内にAIの詳しい担当者や専任エンジニアがいなくても依頼できますか？",
    answer:
      "はい、専門知識は不要です。現在お使いの資料や日々の業務の流れをお聞かせいただくところから、優先業務の選定とAI・人の役割分担を一緒に整理し、当社側も手を動かして実装まで伴走します。",
  },
  {
    question: "社内の実データや顧客情報がAIに学習されたり誤送信されたりしませんか？",
    answer:
      "着手前に法人向けプランやAPIのデータポリシー・学習オフ設定を確認・適用したうえで、参照フォルダとアカウント権限の分離、マスキング基準、社外送信・金額確定前の人による確認承認ステップを標準設計します。",
  },
  {
    question: "定例の頻度はどのくらいですか？ 支援後も相談できますか？",
    answer:
      "定例はスタンダードが月2回以上、プロが毎週、ライトが月1回30分です。初期支援後は、年間AI相談で継続してご相談いただけます。",
  },
  {
    question: "月払いの契約開始日と、申込み時の支払いはどう決まりますか？",
    answer:
      "スタンダード・プロの月払いでは、署名日が1〜15日なら当月1日が契約開始日で初期費用と初月分、16日〜月末なら翌月1日が契約開始日で初期費用のみを申込み時にお支払いいただきます。実際の支援は、契約の締結と入金・決済を確認してから始めます。",
  },
  {
    question: "月払いと6か月一括では、支払方法や初期費用がどう違いますか？",
    answer:
      "スタンダード・プロの月払いは初期費用がかかり、GMOサインで契約を締結した後にStripeでお支払いいただきます（銀行振込をご希望の場合はご案内の期日まで）。6か月一括は初期費用が免除され、お支払いは銀行振込です。",
  },
];

/**
 * 既存の serviceJsonLd() ビルダーへ渡す、画面表示と一致するサービス定義。
 * site-spec.yaml の既存デモルート定義を変更せず、表示内容と JSON-LD を一致させる。
 */
export const CONCEPT_PREVIEW_SERVICE: ServiceSpec = {
  slug: "ai-no-migiude",
  url_path: CONCEPT_PREVIEW_PATH,
  number: "01",
  audience: "本業を伸ばしたい中小企業の経営者向け",
  name: "AIの右腕",
  short_summary:
    "売上と利益に効く仕事を選び、AIを御社の業務に組み込む。生まれた時間とお金を、本業を伸ばすために活かす支援です。",
  icon_name: "cpu",
  lead: "売上と利益に効く仕事を選び、AIを御社の業務に組み込む。生まれた時間とお金を、本業を伸ばすために活かす支援です。",
  pains: [],
  process_steps: [
    {
      step: "01",
      title: "いまの仕事を話す",
      description:
        "初回30分の無料相談で、普段の業務や資料をもとに現場の困りごとと変えたい業務の候補を整理します。",
    },
    {
      step: "02",
      title: "先に変える仕事を決める",
      description:
        "売上・利益につながる業務を絞り込み、AIに任せる工程と人の判断箇所を揃えます。",
    },
    {
      step: "03",
      title: "いつもの業務で試す",
      description:
        "学習オフと人の確認承認ルールを整えたうえで御社の現場の仕事にAIを組み込み、日々の実務で動かしながら調整します。",
    },
    {
      step: "04",
      title: "自社で使い続けられる形にする",
      description:
        "日々の使い方と確認箇所を社内の手順書として整え、現場で回し続けられる形にします。",
    },
  ],
  deliverables: [],
  pricing_guide: {
    display_text:
      "スタンダードプラン 月額165,000円（税込）・初期費用330,000円（税込）／6か月一括990,000円（税込・初期費用免除）、プロプラン 月額330,000円（税込）・初期費用330,000円（税込）／6か月一括1,980,000円（税込・初期費用免除）、ライトプラン 年一括660,000円（税込・初期費用0円）",
    contract_term_note:
      "基本6か月（スタンダード定例月2回以上・プロ毎週）／ライト年間契約（月1回30分）／年間AI相談（初期支援後の継続相談・ご担当者5名まで）",
  },
  fit_companies: [],
  non_fit_companies: [],
  related_case_slugs: [],
  seo_meta: CONCEPT_PREVIEW_META,
};

export const CONCEPT_PREVIEW_ORG_DESCRIPTION =
  "株式会社WorkAsHobby（東京都品川区西五反田八丁目1番13号 5階・2023年創業・代表取締役 小泉頌二郎）は、中堅・中小企業向けに「AIの右腕」をはじめとするAI活用支援（AI業務実装支援・AIエージェント構築・社内定着支援）を主軸に、営業組織構築・研修、副業人材マッチング・BPO、副業支援プログラムを提供しています。売上と利益に効く業務を選び、学習オフ・権限分離・人の確認承認設計を徹底したうえで現場定着まで伴走します。スタンダードプラン（月額165,000円・初期費用330,000円／6か月一括990,000円・初期費用免除）、プロプラン（月額330,000円・初期費用330,000円／6か月一括1,980,000円・初期費用免除）、ライトプラン（年一括660,000円・初期費用0円）を提供し、月払いはGMOサイン契約後のStripe決済（または銀行振込）、一括払いは銀行振込に対応しています（金額はいずれも税込）。";

/**
 * 既存の organizationJsonLd() を継承しつつ、/concept-preview/ の画面表示と整合する
 * 法人名表記・事業および支払方法の説明へ揃える（site-spec.yaml や他ルートは変更しない）。
 */
export function conceptPreviewOrganizationJsonLd(): JsonLdNode {
  const base = organizationJsonLd();
  return {
    ...base,
    name: CONCEPT_PREVIEW_ORG_LEGAL_NAME,
    alternateName: ["WorkAsHobby", "株式会社Work As Hobby"],
    description: CONCEPT_PREVIEW_ORG_DESCRIPTION,
  };
}

/**
 * 既存の serviceJsonLd() を継承しつつ、provider.name を /concept-preview/ の
 * Organization.name（「株式会社WorkAsHobby」）と一致させる。
 */
export function conceptPreviewServiceJsonLd(): JsonLdNode {
  const base = serviceJsonLd(CONCEPT_PREVIEW_SERVICE);
  const provider =
    base.provider && typeof base.provider === "object"
      ? {
          ...(base.provider as Record<string, unknown>),
          name: CONCEPT_PREVIEW_ORG_LEGAL_NAME,
        }
      : {
          "@type": "Organization",
          name: CONCEPT_PREVIEW_ORG_LEGAL_NAME,
        };
  return {
    ...base,
    provider,
  };
}
