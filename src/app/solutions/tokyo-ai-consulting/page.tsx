import { SolutionLpView } from "@/components/solution-lp-view";
import { buildPageMetadata } from "@/lib/metadata";
import { getAreaLpBySlug } from "@/lib/site-spec";

export function generateMetadata() {
  const lp = getAreaLpBySlug("tokyo-ai-consulting");
  return buildPageMetadata(lp.seo_meta, lp.url_path);
}

export default function TokyoAiConsultingPage() {
  return <SolutionLpView mode="area" lp={getAreaLpBySlug("tokyo-ai-consulting")} />;
}
