import Link from "next/link";
import { ChevronRight } from "lucide-react";
import type { BreadcrumbEntry } from "@/lib/json-ld";

interface BreadcrumbsProps {
  readonly entries: readonly BreadcrumbEntry[];
}

export function Breadcrumbs({ entries }: BreadcrumbsProps) {
  return (
    <nav
      aria-label="パンくずリスト"
      className="border-b border-[var(--color-border-subtle)] bg-[var(--color-surface-tint)]/70"
    >
      <div className="container-main py-3">
        <ol className="flex flex-wrap items-center gap-1.5 text-xs text-[var(--color-text-muted)]">
          {entries.map((entry, idx) => {
            const isLast = idx === entries.length - 1;
            return (
              <li key={entry.path} className="inline-flex items-center gap-1.5">
                {idx > 0 ? (
                  <ChevronRight
                    className="h-3.5 w-3.5 shrink-0 text-[var(--color-text-muted)]/70"
                    aria-hidden="true"
                  />
                ) : null}
                {isLast ? (
                  <span
                    aria-current="page"
                    className="font-semibold text-[var(--color-text-primary)]"
                  >
                    {entry.name}
                  </span>
                ) : (
                  <Link
                    href={entry.path}
                    className="transition-colors hover:text-[var(--color-primary)] hover:underline"
                  >
                    {entry.name}
                  </Link>
                )}
              </li>
            );
          })}
        </ol>
      </div>
    </nav>
  );
}
