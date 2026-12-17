import { SolutionDetailView } from "@/components/blueprint/solution-detail-view";
import { getSolutionBySlug } from "@/lib/blueprint/site-data";
import { renewalMetadata } from "@/lib/renewal-metadata";

const solution = getSolutionBySlug("b2b-sales-ai");

export const metadata = renewalMetadata(
  solution.metaTitle,
  solution.metaDescription,
  solution.href,
);

export default function B2bSalesAiSolutionPage() {
  return <SolutionDetailView solution={solution} />;
}
