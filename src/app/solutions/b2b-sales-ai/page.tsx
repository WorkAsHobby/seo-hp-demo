import { SolutionLpView } from "@/components/solution-lp-view";
import { buildPageMetadata } from "@/lib/metadata";
import { getIndustryLpBySlug } from "@/lib/site-spec";

export function generateMetadata() {
  const lp = getIndustryLpBySlug("b2b-sales-ai");
  return buildPageMetadata(lp.seo_meta, lp.url_path);
}

export default function B2bSalesAiPage() {
  return <SolutionLpView mode="industry" lp={getIndustryLpBySlug("b2b-sales-ai")} />;
}
