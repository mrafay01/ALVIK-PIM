"use client";

import { useEffect, useState } from "react";

// "On this page": the page's section headings, with the one being read
// highlighted as you scroll.
export function OnThisPage({ sections }: { sections: { id: string; title: string }[] }) {
  const [active, setActive] = useState(sections[0]?.id);

  useEffect(() => {
    const els = sections.map((s) => document.getElementById(s.id)).filter((e): e is HTMLElement => !!e);
    if (els.length === 0 || typeof IntersectionObserver === "undefined") return;
    const seen = new Map<string, number>();
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) seen.set(e.target.id, e.isIntersecting ? e.boundingClientRect.top : Infinity);
        const visible = [...seen.entries()].filter(([, top]) => top !== Infinity).sort((a, b) => a[1] - b[1]);
        if (visible[0]) setActive(visible[0][0]);
      },
      { rootMargin: "-80px 0px -65% 0px" }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [sections]);

  if (sections.length < 2) return null;
  return (
    <nav aria-label="On this page" className="text-[0.84rem]">
      <div className="mb-2 text-[0.68rem] font-semibold uppercase tracking-wider text-ink-faint">On this page</div>
      <ul className="m-0 flex list-none flex-col gap-0.5 border-l border-border p-0">
        {sections.map((s) => (
          <li key={s.id}>
            <a
              href={`#${s.id}`}
              aria-current={active === s.id ? "true" : undefined}
              className={`-ml-px block border-l-2 py-1 pl-3 no-underline transition-colors duration-150 ${
                active === s.id ? "border-brand-fill font-semibold text-brand" : "border-transparent text-ink-soft hover:text-ink"
              }`}
            >
              {s.title}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
