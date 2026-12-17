import {
  CheckCircle2,
  Cpu,
  ShieldCheck,
  Sparkles,
  UserCheck,
} from "lucide-react";
import type { HeroUiMockupSpec } from "@/lib/site-spec";

interface HeroUiMockupProps {
  readonly mockup: HeroUiMockupSpec;
  readonly surface: "dark" | "light";
}

function statusPill(
  status: "auto" | "review" | "done" | "active",
  isDark: boolean,
) {
  switch (status) {
    case "review":
      return {
        label: "人による確認・承認",
        icon: UserCheck,
        className: isDark
          ? "border-[#FDBA74]/50 bg-[#D85A34]/20 text-[#FDBA74]"
          : "border-[var(--color-contrast-cta)]/35 bg-[#FFF4EC] text-[var(--color-contrast-cta)]",
      };
    case "done":
      return {
        label: "記録・実行済",
        icon: CheckCircle2,
        className: isDark
          ? "border-emerald-400/35 bg-emerald-500/15 text-emerald-300"
          : "border-emerald-600/25 bg-emerald-50 text-emerald-800",
      };
    case "active":
      return {
        label: "受付・照合",
        icon: Sparkles,
        className: isDark
          ? "border-sky-400/35 bg-sky-500/15 text-sky-300"
          : "border-[var(--color-accent)]/30 bg-sky-50 text-[var(--color-accent)]",
      };
    default:
      return {
        label: "自動整理・下書き",
        icon: Cpu,
        className: isDark
          ? "border-white/20 bg-white/10 text-white/85"
          : "border-[var(--color-border-subtle)] bg-[var(--color-surface-tint)] text-[var(--color-primary)]",
      };
  }
}

export function HeroUiMockup({ mockup, surface }: HeroUiMockupProps) {
  const isDark = surface === "dark";

  return (
    <div
      className={`overflow-hidden rounded-2xl border ${
        isDark
          ? "border-white/15 bg-[#191B1F] shadow-[0_24px_64px_rgba(0,0,0,0.45)]"
          : "border-[var(--color-border-subtle)] bg-white shadow-[0_20px_50px_rgba(19,41,75,0.08)]"
      }`}
    >
      {/* Window Header Bar */}
      <div
        className={`flex items-center justify-between gap-3 border-b px-4 py-3 ${
          isDark
            ? "border-white/10 bg-[#121417]"
            : "border-[var(--color-border-subtle)] bg-[var(--color-surface-tint)]/80"
        }`}
      >
        <div className="flex items-center gap-2 min-w-0">
          <span className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
            <span className={`h-2.5 w-2.5 rounded-full ${isDark ? "bg-white/20" : "bg-slate-300"}`} />
            <span className={`h-2.5 w-2.5 rounded-full ${isDark ? "bg-white/20" : "bg-slate-300"}`} />
            <span className={`h-2.5 w-2.5 rounded-full ${isDark ? "bg-white/20" : "bg-slate-300"}`} />
          </span>
          <span
            className={`truncate text-[11px] font-medium ${
              isDark ? "text-white/65" : "text-[var(--color-text-muted)]"
            }`}
          >
            {mockup.window_title}
          </span>
        </div>
        {mockup.status_badge ? (
          <span
            className={`inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-full border px-2.5 py-0.5 text-[10px] font-semibold ${
              isDark
                ? "border-emerald-400/30 bg-emerald-500/10 text-emerald-300"
                : "border-emerald-600/20 bg-emerald-50 text-emerald-800"
            }`}
          >
            <ShieldCheck className="h-3 w-3 shrink-0" aria-hidden="true" />
            {mockup.status_badge}
          </span>
        ) : null}
      </div>

      {/* Main Mockup Body */}
      <div className="p-5 sm:p-6">
        <p
          className={`text-xs font-bold tracking-wide ${
            isDark ? "text-white/90" : "text-[var(--color-primary)]"
          }`}
        >
          {mockup.headline}
        </p>

        <ol className="mt-4 space-y-2.5">
          {mockup.workflow_steps.map((step) => {
            const pill = statusPill(step.status, isDark);
            const StatusIcon = pill.icon;
            const isReview = step.status === "review";

            return (
              <li
                key={step.step_label}
                className={`rounded-xl border px-3.5 py-3 transition-colors ${
                  isReview
                    ? isDark
                      ? "border-[#FDBA74]/40 bg-[#D85A34]/10"
                      : "border-[var(--color-contrast-cta)]/35 bg-[#FFF7F2]"
                    : isDark
                      ? "border-white/10 bg-white/[0.03]"
                      : "border-[var(--color-border-subtle)] bg-[var(--color-surface-tint)]/55"
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex min-w-0 items-center gap-2">
                    <span
                      className={`font-num shrink-0 text-[11px] font-bold ${
                        isReview
                          ? isDark
                            ? "text-[#FDBA74]"
                            : "text-[var(--color-contrast-cta)]"
                          : isDark
                            ? "text-white/55"
                            : "text-[var(--color-text-muted)]"
                      }`}
                    >
                      {step.step_label}
                    </span>
                    <span
                      className={`text-xs font-bold sm:text-[13px] ${
                        isDark ? "text-white" : "text-[var(--color-primary)]"
                      }`}
                    >
                      {step.title}
                    </span>
                  </div>
                  <span
                    className={`inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-full border px-2 py-0.5 text-[10px] font-semibold ${pill.className}`}
                  >
                    <StatusIcon className="h-3 w-3 shrink-0" aria-hidden="true" />
                    {pill.label}
                  </span>
                </div>
                <p
                  className={`mt-1.5 text-[11px] leading-relaxed sm:text-xs ${
                    isDark ? "text-white/70" : "text-[var(--color-text-muted)]"
                  }`}
                >
                  {step.detail}
                </p>
              </li>
            );
          })}
        </ol>

        {mockup.summary_metrics && mockup.summary_metrics.length > 0 ? (
          <div
            className={`mt-4 grid gap-3 border-t pt-4 ${
              mockup.summary_metrics.length === 2
                ? "grid-cols-2"
                : mockup.summary_metrics.length >= 3
                  ? "grid-cols-3"
                  : "grid-cols-1"
            } ${isDark ? "border-white/10" : "border-[var(--color-border-subtle)]"}`}
          >
            {mockup.summary_metrics.map((metric) => (
              <div key={metric.label}>
                <p
                  className={`text-[10px] font-medium ${
                    isDark ? "text-white/55" : "text-[var(--color-text-muted)]"
                  }`}
                >
                  {metric.label}
                </p>
                <p
                  className={`font-num mt-0.5 text-sm font-bold ${
                    isDark ? "text-white" : "text-[var(--color-primary)]"
                  }`}
                >
                  {metric.value}
                </p>
              </div>
            ))}
          </div>
        ) : null}
      </div>
    </div>
  );
}
