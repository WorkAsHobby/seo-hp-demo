import { ChevronDown } from "lucide-react";
import { DraftMark } from "@/components/draft-mark";
import type { SimpleFaq } from "@/lib/json-ld";

interface FaqAccordionProps {
  readonly items: readonly SimpleFaq[];
}

export function FaqAccordion({ items }: FaqAccordionProps) {
  return (
    <div className="divide-y divide-[var(--color-border-subtle)] rounded-2xl border border-[var(--color-border-subtle)] bg-white">
      {items.map((item, idx) => (
        <details key={item.question} className="group" open={idx === 0}>
          <summary className="flex min-h-[56px] cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 text-left text-base font-bold text-[var(--color-primary)] transition-colors hover:bg-[var(--color-surface-tint)]/60 sm:px-7 sm:py-5">
            <span className="flex items-start gap-3">
              <span className="font-num mt-0.5 shrink-0 text-sm font-bold text-[var(--color-contrast-cta)]">
                Q
              </span>
              <span className="leading-snug">
                {item.question}
                {item.draft ? <DraftMark /> : null}
              </span>
            </span>
            <ChevronDown
              className="h-5 w-5 shrink-0 text-[var(--color-text-muted)] transition-transform duration-200 group-open:rotate-180"
              aria-hidden="true"
            />
          </summary>
          <div className="px-5 pb-5 pt-1 text-sm leading-[1.9] text-[var(--color-text-muted)] sm:px-7 sm:pb-6 sm:pl-14 sm:text-[15px]">
            {item.answer}
          </div>
        </details>
      ))}
    </div>
  );
}
