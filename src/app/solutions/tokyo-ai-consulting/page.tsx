import { SolutionDetailView } from "@/components/blueprint/solution-detail-view";
import { getSolutionBySlug } from "@/lib/blueprint/site-data";
import { renewalMetadata } from "@/lib/renewal-metadata";

const solution = getSolutionBySlug("tokyo-ai-consulting");

export const metadata = renewalMetadata(
  solution.metaTitle,
  solution.metaDescription,
  solution.href,
);

export default function TokyoAiConsultingSolutionPage() {
  return <SolutionDetailView solution={solution} />;
}
