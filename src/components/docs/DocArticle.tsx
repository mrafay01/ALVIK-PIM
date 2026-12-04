import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Section } from "@/components/docs/DocBlocks";
import { OnThisPage } from "@/components/docs/OnThisPage";
import { docHref, neighbours } from "@/lib/docs";
import type { DocPage } from "@/lib/docs/types";

// One guide page: heading, sections, "on this page" rail and Previous / Next.
export function DocArticle({ page, hero }: { page: DocPage; hero?: React.ReactNode }) {
  const { prev, next } = neighbours(page.slug);
  return (
    <div className="flex gap-10 py-8 lg:pl-4">
      <article className="min-w-0 max-w-[780px] flex-1">
        {hero ?? (
          <header className="mb-10">
            <div className="mb-2 text-[0.72rem] font-semibold uppercase tracking-wider text-brand">{page.group}</div>
            <h1 className="m-0 font-display text-[2.1rem] font-semibold leading-tight tracking-tight text-ink">{page.title}</h1>
            <p className="m-0 mt-3 text-[1.02rem] leading-relaxed text-ink-soft">{page.summary}</p>
          </header>
        )}
        <div className="flex flex-col gap-12">
          {page.sections.map((s) => (
            <Section key={s.id} section={s} />
          ))}
        </div>

        <nav aria-label="Previous and next page" className="mt-16 grid gap-3 border-t border-border pt-6 sm:grid-cols-2">
          {prev ? (
            <Link
              href={docHref(prev.slug)}
              className="group rounded-md border border-border bg-surface-raised px-4 py-3 no-underline transition-colors duration-150 hover:border-brand"
            >
              <span className="flex items-center gap-1.5 text-[0.72rem] font-semibold uppercase tracking-wide text-ink-faint">
                <ArrowLeft size={12} aria-hidden /> Previous
              </span>
              <span className="mt-0.5 block font-display text-[0.95rem] font-semibold text-ink group-hover:text-brand">{prev.title}</span>
            </Link>
          ) : (
            <span />
          )}
          {next && (
            <Link
              href={docHref(next.slug)}
              className="group rounded-md border border-border bg-surface-raised px-4 py-3 text-right no-underline transition-colors duration-150 hover:border-brand sm:col-start-2"
            >
              <span className="flex items-center justify-end gap-1.5 text-[0.72rem] font-semibold uppercase tracking-wide text-ink-faint">
                Next <ArrowRight size={12} aria-hidden />
              </span>
              <span className="mt-0.5 block font-display text-[0.95rem] font-semibold text-ink group-hover:text-brand">{next.title}</span>
            </Link>
          )}
        </nav>
        <p className="mt-8 text-[0.8rem] text-ink-faint">
          Can&apos;t find what you need? Sign in and use <strong className="font-semibold text-ink-soft">Help &amp; Support</strong>, or use the search box above.
        </p>
      </article>

      <aside className="sticky top-24 hidden h-fit w-[210px] shrink-0 xl:block">
        <OnThisPage sections={page.sections.map((s) => ({ id: s.id, title: s.title }))} />
      </aside>
    </div>
  );
}
