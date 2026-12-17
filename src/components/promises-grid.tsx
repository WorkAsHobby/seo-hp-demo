import { Check, Minus } from "lucide-react";

interface PromisesGridProps {
  readonly canDoTitle?: string;
  readonly cannotDoTitle?: string;
  readonly canDoItems: readonly string[];
  readonly cannotDoItems: readonly string[];
}

export function PromisesGrid({
  canDoTitle = "当社がお約束できること",
  cannotDoTitle = "お約束できないこと・向いていないケース",
  canDoItems,
  cannotDoItems,
}: PromisesGridProps) {
  return (
    <div className="grid gap-6 md:grid-cols-2">
      <div className="rounded-2xl border border-[var(--color-primary)]/20 bg-white p-6 sm:p-8">
        <div className="flex items-center gap-2.5">
          <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[var(--color-primary)] text-white">
            <Check className="h-4 w-4" aria-hidden="true" />
          </span>
          <h3 className="text-lg font-bold text-[var(--color-primary)]">{canDoTitle}</h3>
        </div>
        <ul className="mt-5 space-y-3.5">
          {canDoItems.map((item) => (
            <li
              key={item}
              className="flex items-start gap-3 text-sm leading-relaxed text-[var(--color-text-primary)]"
            >
              <Check
                className="mt-1 h-4 w-4 shrink-0 text-[var(--color-contrast-cta)]"
                aria-hidden="true"
              />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="rounded-2xl border border-[var(--color-border-subtle)] bg-[var(--color-surface-tint)] p-6 sm:p-8">
        <div className="flex items-center gap-2.5">
          <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#D8E1EC] text-[var(--color-primary)]">
            <Minus className="h-4 w-4" aria-hidden="true" />
          </span>
          <h3 className="text-lg font-bold text-[var(--color-primary)]">{cannotDoTitle}</h3>
        </div>
        <ul className="mt-5 space-y-3.5">
          {cannotDoItems.map((item) => (
            <li
              key={item}
              className="flex items-start gap-3 text-sm leading-relaxed text-[var(--color-text-muted)]"
            >
              <Minus
                className="mt-1 h-4 w-4 shrink-0 text-[var(--color-text-muted)]"
                aria-hidden="true"
              />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
