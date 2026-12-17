import { ServiceLpView } from "@/components/service-lp-view";
import { buildPageMetadata } from "@/lib/metadata";
import { getServiceBySlug } from "@/lib/site-spec";

export function generateMetadata() {
  const service = getServiceBySlug("ai");
  return buildPageMetadata(service.seo_meta, service.url_path);
}

export default function AiServicePage() {
  return <ServiceLpView service={getServiceBySlug("ai")} />;
}
