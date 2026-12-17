import { ServiceDetailView } from "@/components/blueprint/service-detail-view";
import { getServiceBySlug } from "@/lib/blueprint/site-data";
import { renewalMetadata } from "@/lib/renewal-metadata";

export const metadata = renewalMetadata(
  "法人向けAI活用支援・業務実装コンサルティング",
  "業務の洗い出しからプロンプト・型・業務連携の実装、現場定着、効果検証まで伴走する法人向けAI活用支援。新規スタンダードは基本6か月・月額16.5万円（税込）。",
  "/ai",
);

export default function AiServicePage() {
  return <ServiceDetailView service={getServiceBySlug("ai")} />;
}
