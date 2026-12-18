import Link from "next/link";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import type { ColumnHeading } from "@/lib/columns";
import { assetUrl } from "@/lib/site-spec";

interface MarkdownArticleBodyProps {
  readonly content: string;
  readonly headings: readonly ColumnHeading[];
}

export function MarkdownArticleBody({
  content,
  headings,
}: MarkdownArticleBodyProps) {
  const idByLine = new Map<number, string>(headings.map((h) => [h.line, h.id]));
  const idByLevelAndText = new Map<string, string>(
    headings.map((h) => [`${h.level}:${h.text}`, h.id]),
  );

  function resolveHeadingId(
    level: 2 | 3,
    startLine: number | undefined,
    fallbackText: string,
  ): string | undefined {
    if (typeof startLine === "number" && idByLine.has(startLine)) {
      return idByLine.get(startLine);
    }
    return idByLevelAndText.get(`${level}:${fallbackText.trim()}`);
  }

  return (
    <div className="mt-10 space-y-5 text-[15px] leading-[1.9] text-[var(--color-text-primary)]/90">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          h2: ({ node, children }) => {
            const id = resolveHeadingId(
              2,
              node?.position?.start?.line,
              typeof children === "string" ? children : "",
            );
            return (
              <h2
                id={id}
                className="mt-12 scroll-mt-24 border-l-4 border-[var(--color-contrast-cta)] pl-3.5 text-xl font-bold leading-snug text-[var(--color-primary)] first:mt-0 sm:text-2xl"
              >
                {children}
              </h2>
            );
          },
          h3: ({ node, children }) => {
            const id = resolveHeadingId(
              3,
              node?.position?.start?.line,
              typeof children === "string" ? children : "",
            );
            return (
              <h3
                id={id}
                className="mt-8 scroll-mt-24 text-lg font-bold leading-snug text-[var(--color-primary)] sm:text-xl"
              >
                {children}
              </h3>
            );
          },
          h4: ({ children }) => (
            <h4 className="mt-6 text-base font-bold text-[var(--color-primary)]">
              {children}
            </h4>
          ),
          p: ({ children }) => (
            <p className="text-[15px] leading-[1.9] text-[var(--color-text-primary)]/90">
              {children}
            </p>
          ),
          ul: ({ children }) => (
            <ul className="my-5 list-disc space-y-2.5 rounded-xl bg-[var(--color-surface-tint)]/75 py-5 pl-9 pr-5 text-sm leading-relaxed text-[var(--color-text-primary)] marker:text-[var(--color-contrast-cta)]">
              {children}
            </ul>
          ),
          ol: ({ children }) => (
            <ol className="my-5 list-decimal space-y-2.5 rounded-xl bg-[var(--color-surface-tint)]/75 py-5 pl-9 pr-5 text-sm leading-relaxed text-[var(--color-text-primary)] marker:font-bold marker:text-[var(--color-primary)]">
              {children}
            </ol>
          ),
          li: ({ children }) => <li className="pl-1">{children}</li>,
          blockquote: ({ children }) => (
            <blockquote className="my-6 rounded-r-xl border-l-4 border-[var(--color-primary)] bg-[var(--color-surface-tint)]/75 px-5 py-4 text-sm leading-relaxed text-[var(--color-text-primary)]">
              {children}
            </blockquote>
          ),
          strong: ({ children }) => (
            <strong className="font-bold text-[var(--color-primary)]">
              {children}
            </strong>
          ),
          hr: () => <hr className="my-8 border-[var(--color-border-subtle)]" />,
          table: ({ children }) => (
            <div className="my-6 w-full overflow-x-auto rounded-xl border border-[var(--color-border-subtle)] bg-white">
              <table className="w-full min-w-[520px] border-collapse text-left text-sm">
                {children}
              </table>
            </div>
          ),
          thead: ({ children }) => (
            <thead className="bg-[var(--color-surface-tint)] text-xs font-bold text-[var(--color-primary)]">
              {children}
            </thead>
          ),
          tbody: ({ children }) => (
            <tbody className="divide-y divide-[var(--color-border-subtle)]">
              {children}
            </tbody>
          ),
          tr: ({ children }) => (
            <tr className="align-top transition-colors hover:bg-[var(--color-surface-tint)]/35">
              {children}
            </tr>
          ),
          th: ({ children }) => (
            <th className="border-b border-[var(--color-border-subtle)] px-4 py-3 font-bold text-[var(--color-primary)]">
              {children}
            </th>
          ),
          td: ({ children }) => (
            <td className="px-4 py-3 leading-relaxed text-[var(--color-text-primary)]">
              {children}
            </td>
          ),
          a: ({ href, children }) => {
            const rawHref = (href ?? "").trim();
            if (!rawHref) {
              return <span>{children}</span>;
            }
            if (rawHref.startsWith("/") && !rawHref.startsWith("//")) {
              return (
                <Link href={rawHref} className="inline-text-link">
                  {children}
                </Link>
              );
            }
            if (rawHref.startsWith("#")) {
              return (
                <a href={rawHref} className="inline-text-link">
                  {children}
                </a>
              );
            }
            return (
              <a
                href={rawHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-text-link"
              >
                {children}
              </a>
            );
          },
          img: ({ src, alt }) => {
            const rawSrc = typeof src === "string" ? src.trim() : "";
            if (!rawSrc) return null;
            const resolvedSrc = rawSrc.startsWith("/") ? assetUrl(rawSrc) : rawSrc;
            return (
              <figure className="my-6 overflow-hidden rounded-2xl border border-[var(--color-border-subtle)] bg-[var(--color-surface-tint)]/40">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={resolvedSrc}
                  alt={alt ?? ""}
                  className="h-auto w-full object-cover"
                />
                {alt ? (
                  <figcaption className="border-t border-[var(--color-border-subtle)] bg-white px-4 py-2.5 text-xs text-[var(--color-text-muted)]">
                    {alt}
                  </figcaption>
                ) : null}
              </figure>
            );
          },
          pre: ({ children }) => (
            <pre className="my-5 overflow-x-auto rounded-xl bg-[var(--color-surface-dark)] p-4 text-xs leading-relaxed text-white">
              {children}
            </pre>
          ),
          code: ({ className, children }) => {
            const isBlock = Boolean(className && className.includes("language-"));
            if (isBlock) {
              return <code className={className}>{children}</code>;
            }
            return (
              <code className="rounded bg-[var(--color-surface-tint)] px-1.5 py-0.5 font-mono text-[13px] text-[var(--color-primary)]">
                {children}
              </code>
            );
          },
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
}
