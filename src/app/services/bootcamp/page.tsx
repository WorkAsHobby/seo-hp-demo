import { ServiceDetailView } from "@/components/blueprint/service-detail-view";
import { getServiceBySlug } from "@/lib/blueprint/site-data";
import { renewalMetadata } from "@/lib/renewal-metadata";

export const metadata = renewalMetadata(
  "副業支援プログラム（3ヶ月実践）",
  "法人営業や事業企画などの実務経験を社外で活かす3ヶ月の実践プログラム。強みの棚卸し、サービス設計、実案件への提案・面談まで伴走します。",
  "/services/bootcamp",
);

export default function ServicesBootcampPage() {
  return <ServiceDetailView service={getServiceBySlug("bootcamp")} />;
}
