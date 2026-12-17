import { ConsultationTakeawaysStrip } from "@/components/consultation-takeaways-strip";
import { CustomerContactForm } from "@/components/customer-contact-form";
import { SiteShell } from "@/components/site-shell";
import { breadcrumbJsonLd, organizationJsonLd } from "@/lib/json-ld";
import { buildPageMetadata } from "@/lib/metadata";
import { assetUrl, getSiteSpec } from "@/lib/site-spec";

export function generateMetadata() {
  const spec = getSiteSpec();
  return buildPageMetadata(spec.pages_meta.contact, "/contact/");
}

export default function ContactPage() {
  const spec = getSiteSpec();
  const formCfg = spec.forms.customer_contact;
  const rep = spec.company_profile.representative;
  const pricing = spec.standard_pricing;

  const breadcrumbs = [
    { name: "ホーム", path: "/" },
    { name: "無料相談・お問い合わせ", path: "/contact/" },
  ] as const;

  const jsonLd = [organizationJsonLd(), breadcrumbJsonLd(breadcrumbs)];

  const pricingSummary = `${pricing.plan_name}（${pricing.scope}／${pricing.duration}）：月額${pricing.monthly_fee}${pricing.monthly_tax_note}、初期費${pricing.initial_fee}。`;

  return (
    <SiteShell jsonLd={jsonLd} minimalChrome={formCfg.hide_global_nav}>
      <section className="bg-[var(--color-surface-tint)] py-6 md:py-9">
        <div className="container-main">
          <div className="mb-5">
            <h1 className="text-2xl font-bold tracking-tight text-[var(--color-primary)] md:text-3xl">
              {spec.pages_meta.contact.h1}
            </h1>
            <p className="mt-1 text-sm text-[var(--color-text-muted)]">
              {formCfg.response_sla} 必須項目をご入力のうえお送りください。
            </p>
          </div>

          <CustomerContactForm
            legalName={spec.company_profile.legal_name}
            pricingSummary={pricingSummary}
            fields={formCfg.fields}
            submitLabel={formCfg.submit_label}
            salesSeparationNotice={formCfg.sales_separation_notice}
            salesUrl={spec.forms.sales_partnership.url}
            reassuranceItems={formCfg.reassurance_items}
            repPhotoSrc={
              rep.photo_asset && rep.photo_asset.trim()
                ? assetUrl(rep.photo_asset)
                : undefined
            }
            repTitle={rep.title}
            repName={rep.name}
            responseSla={formCfg.response_sla}
          />

          <div className="mt-8">
            <ConsultationTakeawaysStrip variant="compact" />
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
