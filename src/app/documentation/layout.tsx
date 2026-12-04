import type { Metadata } from "next";
import { DocsShell, type NavGroup } from "@/components/docs/DocsShell";
import { DOCS_HOME, DOC_GROUPS, DOC_PAGES, buildSearchIndex, docHref, pagesInGroup } from "@/lib/docs";

// The user guide is public: no sign-in, no session lookup. Middleware lets
// /documentation through (it is not one of the protected page prefixes).
export const metadata: Metadata = {
  title: { default: "Alvik PIM Guide", template: "%s · Alvik PIM Guide" },
  description:
    "A plain-language guide to Alvik PIM: products, purchase orders, images, imports and exports. For any kind of store.",
};

const groups: NavGroup[] = DOC_GROUPS.map((g) => ({
  name: g.name,
  pages: pagesInGroup(g.name).map((p) => ({ slug: p.slug, title: p.title, href: docHref(p.slug) })),
}));
const index = buildSearchIndex();

export default function DocumentationLayout({ children }: { children: React.ReactNode }) {
  return (
    <DocsShell groups={groups} index={index} home={DOCS_HOME} firstSlug={DOC_PAGES[0].slug}>
      {children}
    </DocsShell>
  );
}
