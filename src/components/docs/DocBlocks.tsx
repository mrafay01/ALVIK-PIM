import Link from "next/link";
import Image from "next/image";
import { ChevronRight, Info, Lightbulb, TriangleAlert, Link2 } from "lucide-react";
import type { Block, DocSection } from "@/lib/docs/types";

// Renders **bold**, `code` and [text](link) inside a string.
const TOKEN = /(\*\*[^*]+\*\*|`[^`]+`|\[[^\]]+\]\([^)]+\))/g;

export function Inline({ text }: { text: string }) {
  const parts = text.split(TOKEN).filter((p) => p !== "");
  return (
    <>
      {parts.map((part, i) => {
        if (part.startsWith("**") && part.endsWith("**")) {
          return (
            <strong key={i} className="font-semibold text-ink">
              {part.slice(2, -2)}
            </strong>
          );
        }
        if (part.startsWith("`") && part.endsWith("`")) {
          return (
            <code key={i} className="rounded-[6px] bg-surface-sunken px-1.5 py-0.5 font-mono text-[0.84em] text-ink">
              {part.slice(1, -1)}
            </code>
          );
        }
        const link = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(part);
        if (link) {
          const [, label, href] = link;
          const cls = "font-medium text-brand underline decoration-brand/40 underline-offset-2 hover:decoration-brand";
          return href.startsWith("/") ? (
            <Link key={i} href={href} className={cls}>
              {label}
            </Link>
          ) : (
            <a key={i} href={href} className={cls} target="_blank" rel="noopener noreferrer">
              {label}
            </a>
          );
        }
        return <span key={i}>{part}</span>;
      })}
    </>
  );
}

const CALLOUT = {
  note: { icon: Info, box: "bg-brand-bg border-[color:var(--brand-glow)]", ink: "text-brand", label: "Note" },
  tip: { icon: Lightbulb, box: "bg-good-bg border-transparent", ink: "text-good", label: "Tip" },
  warn: { icon: TriangleAlert, box: "bg-warn-bg border-transparent", ink: "text-warn", label: "Careful" },
} as const;

function BlockView({ b }: { b: Block }) {
  switch (b.t) {
    case "p":
      return (
        <p className="m-0 text-[0.95rem] leading-[1.75] text-ink-soft">
          <Inline text={b.text} />
        </p>
      );
    case "h3":
      return <h3 className="m-0 mt-2 font-display text-[1.05rem] font-semibold text-ink">{b.text}</h3>;
    case "ul":
      return (
        <ul className="m-0 flex list-none flex-col gap-2 p-0">
          {b.items.map((it, i) => (
            <li key={i} className="flex gap-3 text-[0.95rem] leading-[1.7] text-ink-soft">
              <span className="mt-[0.72em] h-1.5 w-1.5 shrink-0 rounded-full bg-brand-fill" aria-hidden />
              <span>
                <Inline text={it} />
              </span>
            </li>
          ))}
        </ul>
      );
    case "ol":
      return (
        <ol className="m-0 flex list-none flex-col gap-2.5 p-0">
          {b.items.map((it, i) => (
            <li key={i} className="flex gap-3 text-[0.95rem] leading-[1.7] text-ink-soft">
              <span className="mt-[0.2em] flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand-bg font-mono text-[0.72rem] font-semibold text-brand">
                {i + 1}
              </span>
              <span>
                <Inline text={it} />
              </span>
            </li>
          ))}
        </ol>
      );
    case "steps":
      return (
        <ol className="m-0 flex list-none flex-col p-0">
          {b.items.map((s, i) => (
            <li key={i} className="relative flex gap-4 pb-5 last:pb-0">
              {i < b.items.length - 1 && (
                <span className="absolute left-[15px] top-8 bottom-0 w-px bg-border" aria-hidden />
              )}
              <span className="z-[1] flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-border bg-surface-raised font-mono text-[0.78rem] font-semibold text-brand">
                {i + 1}
              </span>
              <div className="min-w-0 pt-0.5">
                <div className="font-display text-[0.98rem] font-semibold text-ink">
                  <Inline text={s.title} />
                </div>
                <p className="m-0 mt-1 text-[0.92rem] leading-[1.7] text-ink-soft">
                  <Inline text={s.text} />
                </p>
              </div>
            </li>
          ))}
        </ol>
      );
    case "callout": {
      const c = CALLOUT[b.tone];
      const Icon = c.icon;
      return (
        <div className={`flex gap-3 rounded-md border px-4 py-3.5 ${c.box}`} role="note">
          <Icon size={18} className={`mt-0.5 shrink-0 ${c.ink}`} aria-hidden />
          <div className="min-w-0 text-[0.92rem] leading-[1.7] text-ink-soft">
            <div className={`font-display font-semibold ${c.ink}`}>{b.title ?? c.label}</div>
            <Inline text={b.text} />
          </div>
        </div>
      );
    }
    case "table":
      return (
        <div className="overflow-x-auto rounded-md border border-border bg-surface-raised">
          <table className="w-full min-w-[520px] border-collapse text-left text-[0.88rem]">
            <thead>
              <tr>
                {b.head.map((h) => (
                  <th
                    key={h}
                    className="whitespace-nowrap border-b border-border-strong bg-surface-sunken px-4 py-2.5 text-[0.7rem] font-semibold uppercase tracking-wide text-ink-faint"
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {b.rows.map((row, ri) => (
                <tr key={ri} className="border-b border-border last:border-b-0">
                  {row.map((cell, ci) => (
                    <td key={ci} className="px-4 py-3 align-top leading-[1.6] text-ink-soft">
                      <Inline text={cell} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    case "flow":
      return (
        <div className="flex flex-wrap items-stretch gap-y-2 rounded-md border border-border bg-surface-raised p-4" role="list">
          {b.steps.map((s, i) => (
            <div key={i} className="flex items-center" role="listitem">
              <div className="rounded-sm border border-border bg-surface px-3 py-2">
                <div className="font-display text-[0.84rem] font-semibold text-ink">{s.label}</div>
                {s.sub && <div className="text-[0.74rem] leading-tight text-ink-faint">{s.sub}</div>}
              </div>
              {i < b.steps.length - 1 && <ChevronRight size={16} className="mx-1 shrink-0 text-ink-faint" aria-hidden />}
            </div>
          ))}
        </div>
      );
    case "image":
      return (
        <figure className="m-0">
          <Image
            src={b.src}
            alt={b.alt}
            width={1360}
            height={820}
            unoptimized
            className="h-auto w-full rounded-md border border-border-strong shadow-sm"
          />
          {b.caption && <figcaption className="mt-2 text-center text-[0.8rem] text-ink-faint">{b.caption}</figcaption>}
        </figure>
      );
    case "terms":
      return (
        <dl className="m-0 divide-y divide-border rounded-md border border-border bg-surface-raised">
          {b.items.map((t) => (
            <div key={t.term} className="grid gap-1 px-4 py-3 sm:grid-cols-[180px_1fr] sm:gap-4">
              <dt className="font-display text-[0.9rem] font-semibold text-ink">{t.term}</dt>
              <dd className="m-0 text-[0.9rem] leading-[1.65] text-ink-soft">
                <Inline text={t.text} />
              </dd>
            </div>
          ))}
        </dl>
      );
  }
}

export function Section({ section }: { section: DocSection }) {
  return (
    <section id={section.id} className="scroll-mt-24">
      <h2 className="group m-0 mb-4 flex items-center gap-2 font-display text-[1.45rem] font-semibold tracking-tight text-ink">
        {section.title}
        <a
          href={`#${section.id}`}
          aria-label={`Link to ${section.title}`}
          className="text-ink-faint opacity-0 transition-opacity focus:opacity-100 group-hover:opacity-100"
        >
          <Link2 size={16} />
        </a>
      </h2>
      <div className="flex flex-col gap-4">
        {section.blocks.map((b, i) => (
          <BlockView key={i} b={b} />
        ))}
      </div>
    </section>
  );
}
