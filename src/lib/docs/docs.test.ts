import { DOC_GROUPS, DOC_PAGES, buildSearchIndex, docHref, getDoc } from "@/lib/docs";
import type { Block } from "@/lib/docs/types";

function strings(b: Block): string[] {
  switch (b.t) {
    case "p":
    case "h3":
      return [b.text];
    case "ul":
    case "ol":
      return b.items;
    case "steps":
      return b.items.flatMap((s) => [s.title, s.text]);
    case "callout":
      return [b.text];
    case "table":
      return b.rows.flat();
    case "image":
    case "flow":
      return [];
    case "terms":
      return b.items.map((t) => t.text);
  }
}

describe("user guide content", () => {
  it("has unique page slugs and unique section ids per page", () => {
    const slugs = DOC_PAGES.map((p) => p.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    for (const p of DOC_PAGES) {
      const ids = p.sections.map((s) => s.id);
      expect(new Set(ids).size).toBe(ids.length);
    }
  });

  it("puts every page in a known group", () => {
    const names = DOC_GROUPS.map((g) => g.name);
    for (const p of DOC_PAGES) expect(names).toContain(p.group);
    for (const g of names) expect(DOC_PAGES.some((p) => p.group === g)).toBe(true);
  });

  it("every internal link points at a real page (and section, when given)", () => {
    const bad: string[] = [];
    for (const p of DOC_PAGES) {
      for (const s of p.sections) {
        for (const text of s.blocks.flatMap(strings)) {
          for (const m of text.matchAll(/\]\((\/[^)]*)\)/g)) {
            const [path, hash] = m[1].split("#");
            const slug = path === "/documentation" ? DOC_PAGES[0].slug : path.replace("/documentation/", "");
            const target = getDoc(slug);
            if (!path.startsWith("/documentation") || !target || (hash && !target.sections.some((x) => x.id === hash))) {
              bad.push(`${p.slug}: ${m[1]}`);
            }
          }
        }
      }
    }
    expect(bad).toEqual([]);
  });

  it("indexes one entry per section", () => {
    expect(buildSearchIndex().length).toBe(DOC_PAGES.reduce((n, p) => n + p.sections.length, 0));
  });

  it("serves the first page at /documentation", () => {
    expect(docHref(DOC_PAGES[0].slug)).toBe("/documentation");
    expect(docHref("roles")).toBe("/documentation/roles");
  });
});
