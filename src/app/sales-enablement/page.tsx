import { ServiceDetailView } from "@/components/blueprint/service-detail-view";
import { getServiceBySlug } from "@/lib/blueprint/site-data";
import { renewalMetadata } from "@/lib/renewal-metadata";

export const metadata = renewalMetadata(
  "営業組織づくり・法人営業研修・プレイブック設計",
  "属人化した法人営業をチームで再現できる仕組みへ。営業プレイブック設計、CRM/KPI運用整理、実商談ベース研修、AI活用連携まで一貫伴走します。",
  "/sales-enablement",
);

export default function SalesEnablementPage() {
  return <ServiceDetailView service={getServiceBySlug("sales-enablement")} />;
}
