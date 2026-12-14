import type { ReactNode } from "react";
import Link from "next/link";

import type { DataTable, RichText } from "@/data/program-content-types";

// Building blocks for the document-based program pages (PGDM and PGDM
// Marketing). Styles match the shared program template: same heading, card,
// text and accent classes.

export const H2_CLASS = "font-serif text-3xl font-bold leading-tight text-[#061b3a] sm:text-4xl";
export const H3_CLASS = "font-serif text-2xl font-bold text-[#061b3a]";
export const H4_CLASS = "text-lg font-bold text-[#061b3a]";
export const BODY_CLASS = "text-base leading-8 text-slate-600 sm:text-lg";
export const CARD_CLASS =
  "min-w-0 border border-slate-200 bg-white p-6 shadow-[0_8px_25px_rgba(6,27,58,0.05)] sm:p-7";
const LINK_CLASS = "font-semibold text-[#d61f3c] underline-offset-4 hover:underline";

export function Rich({ value }: { value: RichText | string }) {
  if (typeof value === "string") return value;

  return value.map((part, index) => {
    if (typeof part === "string") return part;

    const content = part.bold ? (
      <strong className="font-semibold text-[#061b3a]">{part.text}</strong>
    ) : (
      part.text
    );

    if (!part.href) return <span key={index}>{content}</span>;

    if (part.href.startsWith("/")) {
      return (
        <Link key={index} href={part.href} className={LINK_CLASS}>
          {content}
        </Link>
      );
    }

    const external = /^https?:/.test(part.href);
    return (
      <a
        key={index}
        href={part.href}
        className={LINK_CLASS}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      >
        {content}
      </a>
    );
  });
}

export function Paragraph({ value, className = "mt-5" }: { value: RichText | string; className?: string }) {
  return (
    <p className={`${className} ${BODY_CLASS}`}>
      <Rich value={value} />
    </p>
  );
}

/** A bold lead-in line, as the documents use above some lists. */
export function LeadIn({ children, className = "mt-8" }: { children: ReactNode; className?: string }) {
  return <p className={`${className} text-base font-bold text-[#061b3a] sm:text-lg`}>{children}</p>;
}

export function Bullets({ items, className = "mt-5" }: { items: readonly (string | RichText)[]; className?: string }) {
  return (
    <ul className={`${className} space-y-3`}>
      {items.map((item, index) => (
        <li key={index} className="flex gap-3">
          <span aria-hidden="true" className="mt-1 text-[#d61f3c]">
            ➤
          </span>
          <span className="min-w-0 text-base leading-7 text-slate-600">
            <Rich value={item} />
          </span>
        </li>
      ))}
    </ul>
  );
}

export function Numbered({ items, className = "mt-5" }: { items: readonly (string | RichText)[]; className?: string }) {
  return (
    <ol className={`${className} space-y-3`}>
      {items.map((item, index) => (
        <li key={index} className="flex gap-3">
          <span className="flex h-7 w-7 shrink-0 items-center justify-center bg-[#061b3a] text-sm font-bold text-white">
            {index + 1}
          </span>
          <span className="min-w-0 text-base leading-7 text-slate-600">
            <Rich value={item} />
          </span>
        </li>
      ))}
    </ol>
  );
}

/**
 * Two-column tables wrap; wider tables scroll sideways inside their box on
 * small screens. The first cell of each row is a row header unless
 * `rowHeaders` is false (tables whose columns are parallel lists).
 */
export function Table({
  table,
  className = "mt-6",
  rowHeaders = true,
}: {
  table: DataTable;
  className?: string;
  rowHeaders?: boolean;
}) {
  const wide = table.headers.length > 2;

  return (
    <div className={`${className} w-full max-w-full overflow-x-auto`}>
      <table className={`w-full border-collapse border border-slate-200 bg-white text-left ${wide ? "min-w-[640px]" : ""}`}>
        <thead>
          <tr>
            {table.headers.map((header) => (
              <th
                key={header}
                scope="col"
                className="border border-[#061b3a] bg-[#061b3a] px-4 py-3 text-sm font-bold text-white sm:px-5"
              >
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {table.rows.map((row) => (
            <tr key={row.join("|")} className="even:bg-[#f8faff]">
              {row.map((cell, index) =>
                index === 0 && rowHeaders ? (
                  <th
                    key={index}
                    scope="row"
                    className="border border-slate-200 px-4 py-3 align-top text-sm font-semibold text-[#061b3a] sm:px-5 sm:text-base"
                  >
                    {cell}
                  </th>
                ) : (
                  <td key={index} className="border border-slate-200 px-4 py-3 align-top text-sm text-slate-600 sm:px-5 sm:text-base">
                    {cell}
                  </td>
                ),
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** One FAQ: the question is a real heading (level as in the document) inside a native disclosure. */
export function FaqEntry({
  question,
  answer,
  level,
  children,
}: {
  question: string;
  answer: RichText | string;
  level: 3 | 4;
  /** Shown under the answer text, e.g. a table the answer refers to. */
  children?: ReactNode;
}) {
  const Heading = level === 3 ? "h3" : "h4";

  return (
    <details className="group border border-slate-200 bg-white shadow-[0_8px_25px_rgba(6,27,58,0.04)] open:border-[#d61f3c]/40">
      <summary className="flex cursor-pointer list-none items-start justify-between gap-4 p-5 [&::-webkit-details-marker]:hidden">
        <Heading className="text-base font-bold leading-6 text-[#061b3a] sm:text-lg">{question}</Heading>
        <span aria-hidden="true" className="mt-0.5 shrink-0 text-xl leading-none text-[#d61f3c] transition group-open:rotate-45">
          +
        </span>
      </summary>
      <div className="px-5 pb-5 text-base leading-7 text-slate-600">
        <Rich value={answer} />
        {children}
      </div>
    </details>
  );
}
