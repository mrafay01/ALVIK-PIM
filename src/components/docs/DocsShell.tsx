"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { ArrowRight, BookOpen, Menu, Search, X } from "lucide-react";
import { ThemeSwitcherButton } from "@/components/app/ThemeSwitcherButton";
import type { SearchEntry } from "@/lib/docs/types";

export type NavGroup = { name: string; pages: { slug: string; title: string; href: string }[] };

function hrefFor(entry: SearchEntry, home: string, firstSlug: string): string {
  const base = entry.slug === firstSlug ? home : `${home}/${entry.slug}`;
  return `${base}#${entry.sectionId}`;
}

function snippet(text: string, terms: string[]): string {
  const lower = text.toLowerCase();
  const at = terms.map((t) => lower.indexOf(t)).filter((i) => i >= 0).sort((a, b) => a - b)[0] ?? 0;
  const start = Math.max(0, at - 40);
  const piece = text.slice(start, start + 140).trim();
  return `${start > 0 ? "…" : ""}${piece}${start + 140 < text.length ? "…" : ""}`;
}

function SearchDialog({
  index,
  home,
  firstSlug,
  onClose,
}: {
  index: SearchEntry[];
  home: string;
  firstSlug: string;
  onClose: () => void;
}) {
  const router = useRouter();
  const [q, setQ] = useState("");
  const [active, setActive] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => inputRef.current?.focus(), []);

  const terms = useMemo(() => q.toLowerCase().split(/\s+/).filter(Boolean), [q]);
  const results = useMemo(() => {
    if (terms.length === 0) return [];
    return index
      .map((e) => {
        const title = `${e.pageTitle} ${e.sectionTitle}`.toLowerCase();
        const body = e.text.toLowerCase();
        if (!terms.every((t) => title.includes(t) || body.includes(t))) return null;
        let score = 0;
        for (const t of terms) {
          if (e.sectionTitle.toLowerCase().includes(t)) score += 6;
          if (e.pageTitle.toLowerCase().includes(t)) score += 3;
          if (body.includes(t)) score += 1;
        }
        return { e, score };
      })
      .filter((r): r is { e: SearchEntry; score: number } => r !== null)
      .sort((a, b) => b.score - a.score)
      .slice(0, 8);
  }, [index, terms]);

  function go(entry: SearchEntry) {
    onClose();
    router.push(hrefFor(entry, home, firstSlug));
  }

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center bg-black/55 px-4 pt-[12vh]" onMouseDown={onClose}>
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Search the guide"
        className="w-full max-w-[640px] overflow-hidden rounded-md border border-border-strong bg-surface-raised shadow-lg"
        onMouseDown={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-border px-4">
          <Search size={17} className="shrink-0 text-ink-faint" aria-hidden />
          <input
            ref={inputRef}
            value={q}
            onChange={(e) => {
              setQ(e.target.value);
              setActive(0);
            }}
            onKeyDown={(e) => {
              if (e.key === "Escape") onClose();
              else if (e.key === "ArrowDown") {
                e.preventDefault();
                setActive((a) => Math.min(a + 1, Math.max(results.length - 1, 0)));
              } else if (e.key === "ArrowUp") {
                e.preventDefault();
                setActive((a) => Math.max(a - 1, 0));
              } else if (e.key === "Enter" && results[active]) go(results[active].e);
            }}
            placeholder="Search the guide: quotes, conflicts, roles…"
            aria-label="Search the guide"
            className="h-14 w-full border-0 bg-transparent font-body text-[1rem] text-ink outline-none placeholder:text-ink-faint"
          />
          <button type="button" onClick={onClose} aria-label="Close search" className="text-ink-faint hover:text-ink">
            <X size={18} />
          </button>
        </div>
        <div className="max-h-[52vh] overflow-y-auto p-2">
          {terms.length === 0 ? (
            <p className="m-0 px-3 py-6 text-center text-[0.88rem] text-ink-faint">Type a word to search every page of the guide.</p>
          ) : results.length === 0 ? (
            <p className="m-0 px-3 py-6 text-center text-[0.88rem] text-ink-faint">Nothing found for “{q}”. Try a simpler word.</p>
          ) : (
            <ul className="m-0 list-none p-0">
              {results.map(({ e }, i) => (
                <li key={`${e.slug}#${e.sectionId}`}>
                  <button
                    type="button"
                    onMouseEnter={() => setActive(i)}
                    onClick={() => go(e)}
                    className={`w-full rounded-sm px-3 py-2.5 text-left ${i === active ? "bg-brand-bg" : "hover:bg-surface-overlay"}`}
                  >
                    <div className="flex items-center gap-2 text-[0.68rem] font-semibold uppercase tracking-wide text-ink-faint">
                      {e.group} <ArrowRight size={10} aria-hidden /> {e.pageTitle}
                    </div>
                    <div className="font-display text-[0.95rem] font-semibold text-ink">{e.sectionTitle}</div>
                    <div className="mt-0.5 text-[0.8rem] leading-snug text-ink-soft">{snippet(e.text, terms)}</div>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}

function NavList({ groups, home, onNavigate }: { groups: NavGroup[]; home: string; onNavigate?: () => void }) {
  const pathname = usePathname();
  return (
    <nav aria-label="Guide pages" className="flex flex-col gap-5">
      {groups.map((g) => (
        <div key={g.name}>
          <div className="mb-1.5 flex items-center justify-between px-3 text-[0.68rem] font-semibold uppercase tracking-wider text-ink-faint">
            {g.name}
            <span className="font-mono text-[0.66rem] font-normal">{g.pages.length}</span>
          </div>
          <ul className="m-0 ml-4 flex list-none flex-col gap-0.5 border-l border-border p-0 pl-2">
            {g.pages.map((p) => {
              const on = pathname === p.href || (p.href === home && pathname === `${home}/`);
              return (
                <li key={p.slug}>
                  <Link
                    href={p.href}
                    onClick={onNavigate}
                    aria-current={on ? "page" : undefined}
                    className={`block rounded-sm px-3 py-1.5 text-[0.88rem] no-underline transition-colors duration-150 ${
                      on ? "bg-brand-bg font-semibold text-brand" : "text-ink-soft hover:bg-surface-overlay hover:text-ink"
                    }`}
                  >
                    {p.title}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </nav>
  );
}

export function DocsShell({
  groups,
  index,
  home,
  firstSlug,
  children,
}: {
  groups: NavGroup[];
  index: SearchEntry[];
  home: string;
  firstSlug: string;
  children: React.ReactNode;
}) {
  const [searchOpen, setSearchOpen] = useState(false);
  const [drawer, setDrawer] = useState(false);
  const pathname = usePathname();

  const closeSearch = useCallback(() => setSearchOpen(false), []);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen((v) => !v);
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => setDrawer(false), [pathname]);

  return (
    <div className="min-h-screen bg-surface text-ink">
      <a
        href="#doc-main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[60] focus:rounded-sm focus:bg-surface-raised focus:px-3 focus:py-2"
      >
        Skip to content
      </a>
      <header className="sticky top-0 z-40 border-b border-border bg-[color:var(--glass)] backdrop-blur">
        <div className="mx-auto flex h-16 max-w-[1440px] items-center gap-3 px-4 sm:px-6">
          <button
            type="button"
            onClick={() => setDrawer(true)}
            aria-label="Open the page list"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-border bg-surface-raised text-ink-soft lg:hidden"
          >
            <Menu size={17} />
          </button>
          <Link href={home} className="flex items-center gap-3 no-underline" aria-label="Alvik PIM Guide home">
            <span className="block w-[104px]">
              <Image src="/logos/Alvik Logo v2 - Dark.png" alt="Alvik" width={1244} height={355} priority className="logo-on-dark h-auto w-full" />
              <Image src="/logos/Alvik Logo v2 - Light.png" alt="Alvik" width={1246} height={359} priority className="logo-on-light h-auto w-full" />
            </span>
            <span className="hidden border-l border-border pl-3 font-display text-[0.92rem] font-semibold text-ink-soft sm:block">
              PIM Guide
            </span>
          </Link>

          <div className="ml-auto flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className="flex h-9 items-center gap-2 rounded-full border border-border bg-surface-raised px-3.5 text-[0.84rem] text-ink-faint shadow-btn-quiet transition-colors duration-150 hover:text-ink sm:w-[240px]"
              aria-label="Search the guide"
            >
              <Search size={15} aria-hidden />
              <span className="hidden flex-1 text-left sm:block">Search the guide</span>
              <kbd className="hidden rounded-[6px] border border-border px-1.5 font-mono text-[0.68rem] sm:block">Ctrl K</kbd>
            </button>
            <ThemeSwitcherButton />
            <Link
              href="/login"
              className="hidden items-center gap-1.5 rounded-full bg-[image:linear-gradient(180deg,var(--brand-fill-hover),var(--brand-fill-deep))] px-4 py-2 font-display text-[0.84rem] font-semibold text-on-brand no-underline shadow-btn sm:inline-flex"
            >
              Open the app <ArrowRight size={14} aria-hidden />
            </Link>
          </div>
        </div>
      </header>

      {drawer && (
        <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label="Guide pages">
          <div className="absolute inset-0 bg-black/55" onClick={() => setDrawer(false)} />
          <div className="absolute inset-y-0 left-0 w-[300px] max-w-[85vw] overflow-y-auto border-r border-border bg-surface-raised p-4">
            <div className="mb-4 flex items-center justify-between">
              <span className="flex items-center gap-2 font-display font-semibold text-ink">
                <BookOpen size={16} className="text-brand" aria-hidden /> Guide pages
              </span>
              <button type="button" onClick={() => setDrawer(false)} aria-label="Close" className="text-ink-faint hover:text-ink">
                <X size={18} />
              </button>
            </div>
            <NavList groups={groups} home={home} onNavigate={() => setDrawer(false)} />
            <Link
              href="/login"
              className="mt-6 flex items-center justify-center gap-1.5 rounded-full border border-border px-4 py-2 font-display text-[0.86rem] font-semibold text-ink no-underline"
            >
              Open the app <ArrowRight size={14} aria-hidden />
            </Link>
          </div>
        </div>
      )}

      <div className="mx-auto flex max-w-[1440px] gap-0 px-4 sm:px-6">
        <aside className="sticky top-16 hidden h-[calc(100vh-4rem)] w-[260px] shrink-0 overflow-y-auto py-8 pr-4 lg:block">
          <NavList groups={groups} home={home} />
        </aside>
        <div id="doc-main" className="min-w-0 flex-1">
          {children}
        </div>
      </div>

      {searchOpen && <SearchDialog index={index} home={home} firstSlug={firstSlug} onClose={closeSearch} />}
    </div>
  );
}
