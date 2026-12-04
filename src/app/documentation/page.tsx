import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { DocArticle } from "@/components/docs/DocArticle";
import { GUIDE_PDF_URL } from "@/lib/docs/media";
import { DOC_GROUPS, DOC_PAGES, docHref, pagesInGroup } from "@/lib/docs";

export default function DocumentationHome() {
  const welcome = DOC_PAGES[0];
  const hero = (
    <header className="mb-12">
      <div className="mb-2 text-[0.72rem] font-semibold uppercase tracking-wider text-brand">User guide</div>
      <h1 className="m-0 font-display text-[2.5rem] font-semibold leading-[1.1] tracking-tight text-ink sm:text-[3rem]">
        Learn Alvik PIM, one step at a time.
      </h1>
      <p className="m-0 mt-4 max-w-[60ch] text-[1.08rem] leading-relaxed text-ink-soft">
        Plain words and a clear answer to &ldquo;what do I click next?&rdquo; Covers the main screens: Catalog, purchase orders,
        quotes, images, imports and exports. No sign-in needed to read it.
      </p>
      <div className="mt-6 flex flex-wrap gap-3">
        <Link
          href={docHref("signing-in")}
          className="inline-flex items-center gap-1.5 rounded-full bg-[image:linear-gradient(180deg,var(--brand-fill-hover),var(--brand-fill-deep))] px-5 py-2.5 font-display text-[0.9rem] font-semibold text-on-brand no-underline shadow-btn"
        >
          Sign in and get around <ArrowRight size={15} aria-hidden />
        </Link>
        <Link
          href={docHref("catalog")}
          className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface-raised px-5 py-2.5 font-display text-[0.9rem] font-semibold text-ink no-underline shadow-btn-quiet hover:text-brand"
        >
          Browse the Catalog guide
        </Link>
        <a
          href={GUIDE_PDF_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface-raised px-5 py-2.5 font-display text-[0.9rem] font-semibold text-ink no-underline shadow-btn-quiet hover:text-brand"
        >
          Download the PDF
        </a>
      </div>

      <ul className="m-0 mt-10 grid list-none gap-4 p-0 sm:grid-cols-2 xl:grid-cols-3">
        {DOC_GROUPS.map((g) => {
          const pages = pagesInGroup(g.name);
          return (
            <li key={g.name}>
              <Link
                href={docHref(pages[0].slug === welcome.slug && pages[1] ? pages[1].slug : pages[0].slug)}
                className="group flex h-full flex-col rounded-md border border-border bg-surface-raised p-5 no-underline shadow-sm transition-colors duration-150 hover:border-brand"
              >
                <div className="flex items-center justify-between">
                  <span className="font-display text-[1.02rem] font-semibold text-ink group-hover:text-brand">{g.name}</span>
                  <span className="font-mono text-[0.72rem] text-ink-faint">{pages.length}</span>
                </div>
                <p className="m-0 mt-1.5 text-[0.88rem] leading-relaxed text-ink-soft">{g.blurb}</p>
              </Link>
            </li>
          );
        })}
      </ul>
    </header>
  );
  return <DocArticle page={welcome} hero={hero} />;
}
