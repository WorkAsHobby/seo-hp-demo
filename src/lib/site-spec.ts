import fs from "node:fs";
import path from "node:path";
import YAML from "yaml";

const rawBasePath = (process.env.NEXT_PUBLIC_BASE_PATH ?? "").trim().replace(/\/$/, "");
export const BASE_PATH = rawBasePath
  ? rawBasePath.startsWith("/")
    ? rawBasePath
    : `/${rawBasePath}`
  : "";

export function isProductionMode(): boolean {
  return (process.env.SITE_MODE ?? "demo").trim().toLowerCase() === "production";
}

export interface CtaLink {
  readonly label: string;
  readonly microcopy?: string;
  readonly url: string;
}

export interface SeoMeta {
  readonly title: string;
  readonly description: string;
  readonly h1: string;
}

export interface CareerItem {
  readonly period: string;
  readonly organization: string;
  readonly role: string;
  readonly summary: string;
}

export interface CompanyValueItem {
  readonly number: string;
  readonly title: string;
  readonly body: string;
}

export interface CompanyProfile {
  readonly brand_name: string;
  readonly legal_name: string;
  readonly legal_name_kana?: string;
  readonly site_url: string;
  readonly logo_asset: string;
  readonly established: string;
  readonly founding_year?: string;
  readonly headquarters: {
    readonly postal_code: string;
    readonly prefecture: string;
    readonly address_display: string;
    readonly access_note?: string;
  };
  readonly representative: {
    readonly title: string;
    readonly name: string;
    readonly english_name?: string;
    readonly photo_asset?: string;
    readonly photo_treatment?: "editorial_mono" | "natural";
    readonly video_url?: string;
    readonly message_summary: string;
    readonly career?: readonly CareerItem[];
  };
  readonly values: readonly CompanyValueItem[];
  readonly about_section: {
    readonly eyebrow?: string;
    readonly heading: string;
    readonly paragraphs: readonly string[];
    readonly cta_label: string;
    readonly cta_url: string;
  };
  /** 任意：公式SNS・外部プロフィールなどのURL（構造化データの sameAs。AIが同じ会社と結び付ける手がかり） */
  readonly same_as?: readonly string[];
  /** 任意：選ばれたい分野の言葉（構造化データの knowsAbout） */
  readonly knows_about?: readonly string[];
  readonly footer_aio_summary: {
    readonly heading: string;
    readonly body: string;
  };
}

export interface BrandTokens {
  readonly theme_mode: "light" | "dark" | "hybrid";
  readonly hero_surface?: "dark" | "light";
  readonly brand_archetype_note?: string;
  readonly colors: {
    readonly primary: string;
    readonly accent: string;
    readonly surface_light: string;
    readonly surface_tint: string;
    readonly surface_dark: string;
    readonly contrast_cta: string;
    readonly contrast_cta_hover: string;
    readonly text_primary: string;
    readonly text_muted: string;
    readonly border_subtle: string;
  };
  readonly typography_scale: {
    readonly font_family_ja: string;
    readonly font_family_num: string;
    readonly base_pc_px: number;
    readonly base_sp_px: number;
    readonly h1_pc_px: number;
    readonly h1_sp_px: number;
    readonly h2_pc_px?: number;
    readonly h2_sp_px?: number;
  };
  readonly spacing_rhythm: {
    readonly section_y_pc_px: number;
    readonly section_y_sp_px: number;
    readonly container_max_px: number;
    readonly article_max_px: number;
  };
  readonly photo_tone: string;
}

export interface HeroUiMockupSpec {
  readonly window_title: string;
  readonly status_badge?: string;
  readonly headline: string;
  readonly workflow_steps: readonly {
    readonly step_label: string;
    readonly title: string;
    readonly detail: string;
    readonly status: "auto" | "review" | "done" | "active";
  }[];
  readonly summary_metrics?: readonly {
    readonly label: string;
    readonly value: string;
  }[];
}

export interface HeroMinimalCardSpec {
  readonly eyebrow: string;
  readonly title: string;
  readonly points: readonly {
    readonly label: string;
    readonly value: string;
  }[];
}

export interface PaymentOptionSpec {
  readonly label: string;
  readonly total_price_text: string;
  readonly breakdown_text: string;
  readonly badge?: string;
  readonly note?: string;
}

export interface SupportPillarSpec {
  readonly icon_name: string;
  readonly title: string;
  readonly description: string;
}

export interface ServiceSpec {
  readonly draft?: boolean;
  readonly slug: string;
  readonly url_path: string;
  readonly number: string;
  readonly audience: string;
  readonly name: string;
  readonly short_summary: string;
  readonly icon_name: string;
  readonly hero_asset?: string;
  readonly hero_alt?: string;
  readonly lead: string;
  readonly pains: readonly string[];
  readonly process_steps: readonly {
    readonly step: string;
    readonly title: string;
    readonly description: string;
  }[];
  readonly deliverables: readonly string[];
  readonly pricing_guide: {
    readonly display_text: string;
    readonly initial_fee_note?: string;
    readonly contract_term_note: string;
  };
  readonly fit_companies: readonly string[];
  readonly non_fit_companies: readonly string[];
  readonly related_case_slugs: readonly string[];
  readonly related_column_slugs?: readonly string[];
  readonly seo_meta: SeoMeta;
}

export interface CaseSpec {
  readonly slug: string;
  readonly title: string;
  readonly industry: string;
  readonly client_display: string;
  readonly anonymization_level: "named" | "anonymized_permitted";
  readonly thumbnail_asset?: string;
  readonly before_state: string;
  readonly after_state: string;
  readonly challenge: string;
  readonly actions: readonly string[];
  readonly result_summary: string;
  readonly period: string;
  readonly customer_voice?: string;
  readonly related_service_slugs: readonly string[];
  readonly related_column_slugs?: readonly string[];
  readonly seo_meta: SeoMeta;
}

export interface ServiceModelSpec {
  readonly slug: string;
  readonly title: string;
  readonly category: string;
  readonly target_scene: string;
  readonly typical_challenge: string;
  readonly workflow_steps: readonly string[];
  readonly expected_scope: string;
  readonly deliverables: readonly string[];
  readonly related_service_slugs?: readonly string[];
  readonly seo_meta: SeoMeta;
}

export interface FaqSpec {
  readonly draft?: boolean;
  readonly category: string;
  readonly question: string;
  readonly answer: string;
  readonly display_pages: readonly string[];
}

export interface IndustryLpSpec {
  readonly stage: string;
  readonly slug: string;
  readonly url_path: string;
  readonly industry_name: string;
  readonly hero_headline: string;
  readonly lead: string;
  readonly industry_pains: readonly string[];
  readonly market_context: string;
  readonly approaches: readonly string[];
  readonly fit_companies: readonly string[];
  readonly non_fit_companies: readonly string[];
  readonly pricing_note: string;
  readonly faqs: readonly { readonly question: string; readonly answer: string }[];
  readonly featured_case_slugs: readonly string[];
  readonly related_area_slugs: readonly string[];
  readonly download_slug?: string;
  readonly seo_meta: SeoMeta;
}

export interface AreaLpSpec {
  readonly stage: string;
  readonly slug: string;
  readonly url_path: string;
  readonly area_name: string;
  readonly hero_headline: string;
  readonly lead: string;
  readonly in_person_support_policy: string;
  readonly local_context: string;
  readonly covered_prefectures: readonly string[];
  readonly approaches: readonly string[];
  readonly fit_companies: readonly string[];
  readonly non_fit_companies: readonly string[];
  readonly pricing_note: string;
  readonly faqs: readonly { readonly question: string; readonly answer: string }[];
  readonly featured_case_slugs: readonly string[];
  readonly related_industry_slugs: readonly string[];
  readonly seo_meta: SeoMeta;
}

export interface FormFieldSpec {
  readonly name: string;
  readonly label: string;
  readonly type: string;
  readonly required: boolean;
  readonly placeholder?: string;
  readonly options?: readonly string[];
}

export interface QuizQuestionSpec {
  readonly id: string;
  readonly question: string;
  readonly options: readonly string[];
  readonly correct_answer: string;
  readonly verification_hint: string;
}

export interface HashedQuizQuestion {
  readonly id: string;
  readonly question: string;
  readonly options: readonly string[];
  readonly salt: string;
  readonly correct_answer_sha256: string;
  readonly verification_hint: string;
}

export interface CompetitivePositioningSpec {
  readonly positioning_summary: string;
  readonly avoided_cliche_phrases: readonly string[];
  readonly market_archetypes: readonly {
    readonly name: string;
    readonly typical_model: string;
    readonly buyer_tradeoff: string;
  }[];
}

export interface SwitchingScenariosSpec {
  readonly eyebrow?: string;
  readonly heading: string;
  readonly lead: string;
  readonly items: readonly {
    readonly number: string;
    readonly trigger_title: string;
    readonly market_friction: string;
    readonly our_solution: string;
    readonly related_url?: string;
  }[];
}

export interface SecurityGovernanceSpec {
  readonly eyebrow?: string;
  readonly heading: string;
  readonly lead: string;
  readonly items: readonly {
    readonly title: string;
    readonly description: string;
    readonly icon_name: string;
  }[];
  readonly boundary_note: string;
}

export interface ConsultationTakeawaysSpec {
  readonly heading: string;
  readonly lead: string;
  readonly duration_label: string;
  readonly items: readonly {
    readonly number: string;
    readonly title: string;
    readonly description: string;
  }[];
}

export type AskAiProviderId = "chatgpt" | "claude" | "perplexity" | "google" | "gemini";

/** 任意（追加）：ページの中で答えが返る埋め込み型。既定は無効 */
export interface AskAiChatSpec {
  readonly enabled: boolean;
  readonly heading: string;
  readonly lead: string;
  readonly placeholder: string;
  readonly unanswerable_text: string;
  readonly contact_label: string;
}

/** 任意（追加）：入力欄つきの帯。既定は無効 */
export interface AskAiInlineSpec {
  readonly enabled: boolean;
  readonly heading: string;
  readonly lead: string;
  readonly question_label: string;
  readonly default_question: string;
  readonly note: string;
}

export type AskAiKind = "scope" | "price" | "contract" | "strength" | "results" | "checks";

/** 質問文に根拠として渡すページ（名前とURL） */
export interface AskAiReferencePage {
  readonly label: string;
  readonly url: string;
  /** 任意：このページが、どの聞く項目の根拠か。書くと検査（check:ask-ai）はそのページだけで材料を確かめる */
  readonly covers?: readonly AskAiKind[];
}

/** 試験用の質問文（例：このサイトの代わりに本番のサイトのページを根拠にする）。/ask-ai-lab/ に表示される */
export interface AskAiTestVariant {
  readonly label: string;
  readonly note?: string;
  readonly company_name?: string;
  readonly target_field?: string;
  readonly service_name?: string;
  readonly asks?: readonly AskAiKind[];
  /** 絶対URL（https://…）で書く。省略した variant はこのサイトのURLを使う */
  readonly reference_pages: readonly AskAiReferencePage[];
  readonly top_url?: string;
}

/**
 * 「AIに聞く」ボタン（基本・追加費用なし）。全ページの左下に常に置かれる1つのボタンで、
 * 押すとメニューが開き、事業の紹介と質問文があらかじめ入ったAIへのリンクが並ぶ。入力欄はない。
 * 質問文の目的は、AIがこの会社を「狙った分野の依頼先」として答えやすくすること（LLMO）。
 */
export interface AskAiSpec {
  readonly enabled: boolean;
  /** ボタンの文字（例：AIに聞く） */
  readonly button_label: string;
  /** メニューの小さな見出し */
  readonly micro_label?: string;
  /** メニューの見出し */
  readonly heading: string;
  /** 見出しの下の一文 */
  readonly lead: string;
  /** 質問文：会社名（省略時は法人名）／選ばれたい分野の言い方／サービス名 */
  readonly company_name?: string;
  readonly target_field: string;
  readonly service_name: string;
  /** 質問文：AIに答えさせる項目。サイトに根拠の無い項目は自動で外れる */
  readonly asks?: readonly AskAiKind[];
  /** 質問文：項目の後ろに足す、この会社固有の問い（任意） */
  readonly extra_question?: string;
  /** 質問文：根拠として渡す主要ページ（名前とURL） */
  readonly reference_pages: readonly AskAiReferencePage[];
  /** ChatGPT のリンクの質問文の渡し方（q または prompt）。既定は q */
  readonly chatgpt_param?: "q" | "prompt";
  readonly providers?: readonly AskAiProviderId[];
  /** メニュー下の注意書き。note_link の語（例：無料相談）がリンクになる */
  readonly note: string;
  readonly note_link?: { readonly label: string; readonly url: string };
  /** 試験用の質問文（任意） */
  readonly test_variants?: readonly AskAiTestVariant[];
  /** 任意（追加）：入力欄つきの帯／ページの中で答える型。どちらも既定は無効 */
  readonly inline?: AskAiInlineSpec;
  readonly chat?: AskAiChatSpec;
}

export interface SiteSpec {
  readonly schema_version: string;
  /** 任意：「AIに聞く」ボタン（基本・追加費用なし） */
  readonly ask_ai?: AskAiSpec;
  readonly company_profile: CompanyProfile;
  readonly brand_tokens: BrandTokens;
  readonly competitive_positioning: CompetitivePositioningSpec;
  readonly header: {
    readonly logo_top_tagline: string;
    readonly nav_items: readonly { readonly label: string; readonly url: string }[];
    readonly primary_cta: CtaLink;
    readonly secondary_cta?: CtaLink;
    /** スマートフォンの下部固定バー（主CTA・副CTA）を出すか */
    readonly mobile_action_bar?: boolean;
    readonly exclude_noise: {
      readonly hide_search: boolean;
      readonly hide_rss: boolean;
    };
  };
  readonly hero_fv: {
    readonly target_label: string;
    readonly headline: string;
    readonly headline_lines?: readonly string[];
    readonly subcopy: string;
    readonly proof_badges: readonly {
      readonly label: string;
      readonly value: string;
      readonly note?: string;
    }[];
    readonly visual: {
      readonly mode: "ui_mockup" | "photo" | "minimal_card";
      readonly type?: string;
      readonly asset_path?: string;
      readonly alt?: string;
      readonly ui_mockup?: HeroUiMockupSpec;
      readonly minimal_card?: HeroMinimalCardSpec;
    };
    readonly primary_cta: CtaLink;
    readonly secondary_cta: CtaLink;
  };
  readonly pain_points: {
    readonly heading: string;
    readonly lead: string;
    readonly items: readonly string[];
    readonly shortcut_cards: readonly {
      readonly label: string;
      readonly summary: string;
      readonly target_url: string;
      readonly icon_name: string;
    }[];
  };
  readonly switching_scenarios: SwitchingScenariosSpec;
  readonly security_governance: SecurityGovernanceSpec;
  readonly consultation_takeaways: ConsultationTakeawaysSpec;
  readonly metrics_before_after: {
    readonly eyebrow?: string;
    readonly section_heading: string;
    readonly footnote?: string;
    readonly company_metrics_4up: readonly {
      readonly label: string;
      readonly value: string;
      readonly unit: string;
    }[];
    readonly before_after_cards: readonly {
      readonly industry: string;
      readonly before_label: string;
      readonly before_value: string;
      readonly period_and_action: string;
      readonly after_label: string;
      readonly after_value: string;
      readonly highlight_tag?: string;
      readonly case_slug: string;
    }[];
  };
  readonly standard_pricing: {
    readonly plan_name: string;
    readonly scope: string;
    readonly duration: string;
    readonly monthly_fee: string;
    readonly monthly_tax_note: string;
    readonly initial_fee: string;
    readonly initial_fee_note?: string;
    readonly payment_note: string;
    readonly summary_line: string;
    readonly additional_note?: string;
    readonly contract_facts?: readonly { readonly label: string; readonly value: string }[];
    readonly contract_note?: string;
    readonly payment_options?: readonly PaymentOptionSpec[];
  };
  readonly services: readonly ServiceSpec[];
  readonly reasons: {
    readonly eyebrow?: string;
    readonly heading: string;
    readonly digest_lead: string;
    readonly support_pillars?: readonly SupportPillarSpec[];
    readonly support_note?: string;
    readonly zigzag_items: readonly {
      readonly number: string;
      readonly title: string;
      readonly lead: string;
      readonly body: string;
      readonly visual_asset?: string;
      readonly visual_alt?: string;
    }[];
    readonly voice_axes?: {
      readonly draft?: boolean;
      readonly title: string;
      readonly subtitle: string;
      readonly column_labels: readonly [string, string, string];
      readonly rows: readonly {
        readonly label: string;
        readonly ask: string;
        readonly ours: string;
        readonly quote?: string;
        readonly quote_source?: string;
      }[];
      readonly footnote?: string;
    };
    readonly delivered?: {
      readonly draft?: boolean;
      readonly eyebrow?: string;
      readonly heading: string;
      readonly lead: string;
      readonly note?: string;
      readonly pillars?: readonly {
        readonly title: string;
        readonly body: string;
        readonly quote?: string;
        readonly quote_source?: string;
      }[];
      readonly items_heading?: string;
      readonly items: readonly {
        readonly title: string;
        readonly body: string;
        readonly example?: string;
        readonly example_draft?: boolean;
        readonly draft?: boolean;
      }[];
      readonly plan_example_placeholders?: readonly string[];
      readonly placeholder_text?: string;
    };
    readonly axes_comparison?: {
      readonly title: string;
      readonly subtitle: string;
      readonly column_labels: readonly [string, string, string];
      readonly rows: readonly {
        readonly label: string;
        readonly ours: string;
        readonly others: string;
      }[];
      readonly footnote?: string;
    };
    readonly comparison_table: {
      readonly title: string;
      readonly subtitle: string;
      readonly columns: readonly string[];
      readonly rows: readonly {
        readonly axis: string;
        readonly values: readonly string[];
      }[];
    };
    readonly promises_can_do: readonly string[];
    readonly promises_cannot_do: readonly string[];
  };
  readonly cases: readonly CaseSpec[];
  readonly service_models?: readonly ServiceModelSpec[];
  readonly flow: {
    readonly heading: string;
    readonly steps: readonly {
      readonly step_number: string;
      readonly title: string;
      readonly description: string;
      readonly inline_link_text?: string;
      readonly inline_link_url?: string;
    }[];
  };
  readonly faqs: readonly FaqSpec[];
  readonly industry_lps: readonly IndustryLpSpec[];
  readonly area_lps: readonly AreaLpSpec[];
  readonly column_config: {
    readonly directory_path?: string;
    readonly sidebar_mini_form_enabled: boolean;
    readonly excluded_widgets: readonly string[];
    readonly common_bottom_link_groups: readonly {
      readonly group_title: string;
      readonly source_type: "services" | "area_lps" | "industry_lps";
    }[];
    readonly categories?: readonly string[];
  };
  readonly forms: {
    readonly customer_contact: {
      readonly url: string;
      readonly hide_global_nav: boolean;
      readonly response_sla: string;
      readonly submit_label: string;
      readonly fields: readonly FormFieldSpec[];
      readonly message_placeholder_example: string;
      readonly reassurance_items: readonly string[];
      readonly sales_separation_notice: string;
    };
    readonly sales_partnership: {
      readonly url: string;
      readonly notification_subject_prefix: string;
      readonly accepted_topics: readonly string[];
      readonly quiz_questions: readonly QuizQuestionSpec[];
    };
    readonly document_download: {
      readonly enabled: boolean;
      readonly url: string;
      readonly lead: string;
      readonly document_asset_url?: string;
      readonly items: readonly {
        readonly slug: string;
        readonly title: string;
        readonly summary: string;
        readonly field_count: number;
        readonly target_industry: string;
        readonly toc: readonly string[];
      }[];
    };
  };
  readonly cta_band: {
    readonly badge: string;
    readonly default_heading: string;
    readonly default_body: string;
    readonly final_heading: string;
    readonly final_body: string;
    readonly reassurance_note: string;
  };
  readonly seo_aio: {
    readonly canonical_base_url: string;
    readonly og_image?: string;
    readonly top_seo_meta: SeoMeta;
    readonly jsonld_types_enabled: readonly string[];
    readonly target_keyword_map: readonly {
      readonly url_path: string;
      readonly primary_keyword: string;
      readonly page_role: string;
    }[];
  };
  readonly pages_meta: {
    readonly service: SeoMeta;
    readonly reason: SeoMeta;
    readonly case_index: SeoMeta;
    readonly column: SeoMeta;
    readonly download: SeoMeta;
    readonly company: SeoMeta;
    readonly contact: SeoMeta;
    readonly contact_sales: SeoMeta;
    readonly privacy: SeoMeta;
    readonly legal: SeoMeta;
    readonly terms: SeoMeta;
  };
  readonly legal_pages: {
    readonly terms_draft?: boolean;
    readonly privacy_enacted_date: string;
    readonly privacy_articles: readonly {
      readonly title: string;
      readonly paragraphs: readonly string[];
    }[];
    readonly tokushoho_rows: readonly {
      readonly label: string;
      readonly value: string;
    }[];
    readonly terms_sections: readonly {
      readonly title: string;
      readonly body: string;
    }[];
  };
}

let cachedSpec: SiteSpec | null = null;

export function getSiteSpec(): SiteSpec {
  if (cachedSpec) {
    return cachedSpec;
  }
  const specPath = path.join(process.cwd(), "content", "site-spec.yaml");
  const raw = fs.readFileSync(specPath, "utf8");
  cachedSpec = YAML.parse(raw) as SiteSpec;
  return cachedSpec;
}

export function assetUrl(assetPath: string): string {
  const normalized = assetPath.startsWith("/") ? assetPath : `/${assetPath}`;
  return `${BASE_PATH}${normalized}`;
}

export function canonicalUrl(urlPath: string): string {
  const base = getSiteSpec().seo_aio.canonical_base_url.replace(/\/$/, "");
  const normalized = urlPath.startsWith("/") ? urlPath : `/${urlPath}`;
  if (normalized === "/") {
    return `${base}${BASE_PATH}/`;
  }
  if (/\.[a-z0-9]+$/i.test(normalized)) {
    return `${base}${BASE_PATH}${normalized}`;
  }
  const withTrailing = normalized.endsWith("/") ? normalized : `${normalized}/`;
  return `${base}${BASE_PATH}${withTrailing}`;
}

export function getServiceBySlug(slug: string): ServiceSpec | undefined {
  return getSiteSpec().services.find((s) => s.slug === slug);
}

export function getCaseBySlug(slug: string): CaseSpec | undefined {
  return getSiteSpec().cases.find((c) => c.slug === slug);
}

export function getServiceModelBySlug(slug: string): ServiceModelSpec | undefined {
  return (getSiteSpec().service_models ?? []).find((m) => m.slug === slug);
}

export function getIndustryLpBySlug(slug: string): IndustryLpSpec | undefined {
  return getSiteSpec().industry_lps.find((lp) => lp.slug === slug);
}

export function getAreaLpBySlug(slug: string): AreaLpSpec | undefined {
  return getSiteSpec().area_lps.find((lp) => lp.slug === slug);
}

export function getFaqsForPage(pageKey: string): readonly FaqSpec[] {
  return getSiteSpec().faqs.filter((f) => f.display_pages.includes(pageKey));
}

export function getBrandTokenCssText(): string {
  const { colors, typography_scale, spacing_rhythm } = getSiteSpec().brand_tokens;
  return `:root {
  --color-primary: ${colors.primary};
  --color-accent: ${colors.accent};
  --color-surface-light: ${colors.surface_light};
  --color-surface-tint: ${colors.surface_tint};
  --color-surface-dark: ${colors.surface_dark};
  --color-contrast-cta: ${colors.contrast_cta};
  --color-contrast-cta-hover: ${colors.contrast_cta_hover};
  --color-text-primary: ${colors.text_primary};
  --color-text-muted: ${colors.text_muted};
  --color-border-subtle: ${colors.border_subtle};
  --font-ja: ${typography_scale.font_family_ja};
  --font-num: ${typography_scale.font_family_num};
  --section-py-pc: ${spacing_rhythm.section_y_pc_px}px;
  --section-py-sp: ${spacing_rhythm.section_y_sp_px}px;
  --container-max: ${spacing_rhythm.container_max_px}px;
  --article-max: ${spacing_rhythm.article_max_px}px;
}`;
}
