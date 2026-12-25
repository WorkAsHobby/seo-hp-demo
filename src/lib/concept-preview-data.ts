import {
  organizationJsonLd,
  serviceJsonLd,
  type JsonLdNode,
  type SimpleFaq,
} from "@/lib/json-ld";
import type { SeoMeta, ServiceSpec } from "@/lib/site-spec";

export const CONCEPT_PREVIEW_PATH = "/concept-preview/";

/**
 * /concept-preview/ フッターおよび公式特商法表記（workashobby.com/legal）と一致する法人名表記。
 */
export const CONCEPT_PREVIEW_ORG_LEGAL_NAME = "株式会社Work As Hobby";

export const CONCEPT_PREVIEW_META: SeoMeta = {
  title: "AIの右腕 | 本業の業績と、利益構造を変える。",
  description:
    "売上と利益に効く仕事を選び、AIを御社の業務に組み込む「AIの右腕」（株式会社Work As Hobby）の支援内容・進め方・料金プラン・導入事例・よくある質問のご案内です。",
  h1: "本業の業績と、利益構造を変える。",
};

export const CONCEPT_PREVIEW_OFFICIAL_LINKS = {
  contact: "https://workashobby.com/contact?service=ai",
  legal: "https://workashobby.com/legal",
  privacy: "https://workashobby.com/privacy",
} as const;

export const CONCEPT_PREVIEW_FAQS: readonly SimpleFaq[] = [
  {
    question: "何をAI化するか決まっていなくても、相談できますか？",
    answer:
      "いまの業務を伺い、どの仕事から変えるかを整理します。社内に実装担当者がいない場合も、スタンダード・プロで業務への導入を支援します。",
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
        "普段の業務や資料をもとに、現場の困りごとと変えたい業務の候補を整理します。",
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
        "御社の現場の仕事にAIを組み込み、日々の実務で動かしながら使いやすさを調整します。",
    },
    {
      step: "04",
      title: "自社で使い続けられる形にする",
      description:
        "日々の使い方と確認箇所を社内の手順として整え、現場で回し続けられる形にします。",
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

const CONCEPT_PREVIEW_ORG_DESCRIPTION =
  "株式会社Work As Hobby（東京都品川区西五反田八丁目1番13号 5階・2023年創業）は、中堅・中小企業向けに「AIの右腕」をはじめとする法人AI業務実装支援・社内定着支援を提供しています。普段の業務や資料をもとに売上と利益に効く仕事を選び、AIを御社の業務に組み込み、自社で使い続けられる形まで伴走します。スタンダードプラン（月額165,000円・初期費用330,000円／6か月一括990,000円・初期費用免除）、プロプラン（月額330,000円・初期費用330,000円／6か月一括1,980,000円・初期費用免除）、ライトプラン（年一括660,000円・初期費用0円）を提供し、月払いはGMOサイン契約後のStripe決済（または銀行振込）、一括払いは銀行振込に対応しています（金額はいずれも税込）。";

/**
 * 既存の organizationJsonLd() を継承しつつ、/concept-preview/ の画面表示と整合する
 * 法人名表記・事業および支払方法の説明へ揃える（site-spec.yaml や他ルートは変更しない）。
 */
export function conceptPreviewOrganizationJsonLd(): JsonLdNode {
  const base = organizationJsonLd();
  return {
    ...base,
    name: CONCEPT_PREVIEW_ORG_LEGAL_NAME,
    alternateName: ["WorkAsHobby", "株式会社WorkAsHobby"],
    description: CONCEPT_PREVIEW_ORG_DESCRIPTION,
  };
}

/**
 * 既存の serviceJsonLd() を継承しつつ、provider.name を /concept-preview/ の
 * Organization.name（「株式会社Work As Hobby」）と一致させる。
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
