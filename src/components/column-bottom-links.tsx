import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { getSiteSpec } from "@/lib/site-spec";

export function ColumnBottomLinks() {
  const spec = getSiteSpec();

  const resolveItems = (sourceType: "services" | "area_lps" | "industry_lps") => {
    if (sourceType === "services") {
      return spec.services.map((s) => ({ label: s.name, url: s.url_path }));
    }
    if (sourceType === "area_lps") {
      return spec.area_lps.map((a) => ({ label: a.area_name, url: a.url_path }));
    }
    return spec.industry_lps.map((i) => ({ label: i.industry_name, url: i.url_path }));
  };

  return (
    <section
      aria-label="関連サービス・対応エリア・業種別支援"
      className="mt-12 rounded-2xl border border-[var(--color-border-subtle)] bg-[var(--color-surface-tint)] p-6 sm:p-8"
    >
      <h2 className="text-lg font-bold text-[var(--color-primary)]">
        関連する支援メニュー・対応エリア
      </h2>
      <div className="mt-5 grid gap-6 md:grid-cols-3">
        {spec.column_config.common_bottom_link_groups.map((group) => {
          const items = resolveItems(group.source_type);
          return (
            <div key={group.group_title}>
              <h3 className="text-xs font-bold tracking-wide text-[var(--color-text-muted)]">
                {group.group_title}
              </h3>
              <ul className="mt-3 space-y-2">
                {items.map((item) => (
                  <li key={item.url}>
                    <Link
                      href={item.url}
                      className="group inline-flex items-start gap-1.5 text-sm font-medium text-[var(--color-text-primary)] transition-colors hover:text-[var(--color-contrast-cta)]"
                    >
                      <ArrowUpRight
                        className="mt-1 h-3.5 w-3.5 shrink-0 text-[var(--color-text-muted)] transition-colors group-hover:text-[var(--color-contrast-cta)]"
                        aria-hidden="true"
                      />
                      <span>{item.label}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </section>
  );
}
