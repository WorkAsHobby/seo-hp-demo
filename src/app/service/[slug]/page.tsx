import { notFound } from "next/navigation";
import { ServiceLpView } from "@/components/service-lp-view";
import { buildPageMetadata } from "@/lib/metadata";
import { getServiceBySlug, getSiteSpec } from "@/lib/site-spec";

export function generateStaticParams() {
  return getSiteSpec().services.map((service) => ({
    slug: service.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return {};
  return buildPageMetadata(service.seo_meta, service.url_path);
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) {
    notFound();
  }
  return <ServiceLpView service={service} />;
}
