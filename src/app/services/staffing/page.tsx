import { ServiceDetailView } from "@/components/blueprint/service-detail-view";
import { getServiceBySlug } from "@/lib/blueprint/site-data";
import { renewalMetadata } from "@/lib/renewal-metadata";

export const metadata = renewalMetadata(
  "副業人材マッチング・BPO業務支援",
  "業務の切り出し・人材要件定義から、実務経験ある副業人材とのマッチング、稼働後の連携フォローまで一貫支援。チームの実行力を柔軟に強化します。",
  "/services/staffing",
);

export default function ServicesStaffingPage() {
  return <ServiceDetailView service={getServiceBySlug("staffing")} />;
}
