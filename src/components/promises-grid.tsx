import { Check, Minus } from "lucide-react";

interface PromisesGridProps {
  readonly canDoTitle?: string;
  readonly cannotDoTitle?: string;
  readonly canDoItems: readonly string[];
  readonly cannotDoItems: readonly string[];
}

export function PromisesGrid({
  canDoTitle = "WorkAsHobbyがお約束できること",
  cannotDoTitle = "お約束できないこと・向いていないケース",
  canDoItems,
  cannotDoItems,
}: PromisesGridProps) {
  return (
    <div className="grid gap-6 md:grid-cols-2">
      <div className="rounded-2xl border border-[#121213]/15 bg-white p-6 sm:p-8">
        <div className="flex items-center gap-2.5">
          <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#121213] text-white">
            <Check className="h-4 w-4" aria-hidden="true" />
          </span>
          <h3 className="text-lg font-bold text-[#121213]">{canDoTitle}</h3>
        </div>
        <ul className="mt-5 space-y-3.5">
          {canDoItems.map((item) => (
            <li
              key={item}
              className="flex items-start gap-3 text-sm leading-relaxed text-[#121213]"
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
          <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#D8DCE3] text-[#121213]">
            <Minus className="h-4 w-4" aria-hidden="true" />
          </span>
          <h3 className="text-lg font-bold text-[#121213]">{cannotDoTitle}</h3>
        </div>
        <ul className="mt-5 space-y-3.5">
          {cannotDoItems.map((item) => (
            <li
              key={item}
              className="flex items-start gap-3 text-sm leading-relaxed text-[var(--color-text-muted)]"
            >
              <Minus
                className="mt-1 h-4 w-4 shrink-0 text-[#8A909B]"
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
