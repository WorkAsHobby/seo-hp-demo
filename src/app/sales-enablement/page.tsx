import { ServiceLpView } from "@/components/service-lp-view";
import { buildPageMetadata } from "@/lib/metadata";
import { getServiceBySlug } from "@/lib/site-spec";

export function generateMetadata() {
  const service = getServiceBySlug("sales-enablement");
  return buildPageMetadata(service.seo_meta, service.url_path);
}

export default function SalesEnablementPage() {
  return <ServiceLpView service={getServiceBySlug("sales-enablement")} />;
}
