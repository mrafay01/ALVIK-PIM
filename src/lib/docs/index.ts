import type { DocPage, SearchEntry } from "./types";
import { GETTING_STARTED } from "./content/gettingStarted";
import { CATALOG } from "./content/catalog";
import { PURCHASE_ORDERS } from "./content/purchaseOrders";
import { IMAGES_AND_FILES } from "./content/imagesAndFiles";
import { HELP } from "./content/help";
import type { Block } from "./types";

// Pages in reading order. The sidebar groups them by `group`, and the Previous
// / Next links at the bottom of each page follow this order.
export const DOC_PAGES: DocPage[] = [
  ...GETTING_STARTED,
  ...CATALOG,
  ...PURCHASE_ORDERS,
  ...IMAGES_AND_FILES,
  ...HELP,
];

export const DOC_GROUPS: { name: string; blurb: string }[] = [
  { name: "Getting started", blurb: "What PIM is, how it fits together, roles and the words used." },
  { name: "Catalog", blurb: "The verified product list: browse, add, fix and approve." },
  { name: "Purchase Orders", blurb: "Vendor quotes, order stages, the checklist and Monday.com." },
  { name: "Images", blurb: "Photos and videos for every item." },
  { name: "Imports and exports", blurb: "Every file you can bring in or take out." },
  { name: "Help", blurb: "Notifications, what messages mean and how to get help." },
];

export const DOCS_HOME = "/documentation";

// The first page lives at /documentation itself; every other page at
// /documentation/<slug>.
export function docHref(slug: string): string {
  return slug === DOC_PAGES[0].slug ? DOCS_HOME : `${DOCS_HOME}/${slug}`;
}

export function getDoc(slug: string): DocPage | undefined {
  return DOC_PAGES.find((p) => p.slug === slug);
}

export function pagesInGroup(group: string): DocPage[] {
  return DOC_PAGES.filter((p) => p.group === group);
}

export function neighbours(slug: string): { prev?: DocPage; next?: DocPage } {
  const i = DOC_PAGES.findIndex((p) => p.slug === slug);
  if (i === -1) return {};
  return { prev: DOC_PAGES[i - 1], next: DOC_PAGES[i + 1] };
}

// Strips the inline markup so search works on plain words.
export function plain(text: string): string {
  return text
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/\*\*([^*]+)\*\*/g, "$1")
    .replace(/`([^`]+)`/g, "$1");
}

function blockText(b: Block): string {
  switch (b.t) {
    case "p":
    case "h3":
      return plain(b.text);
    case "ul":
    case "ol":
      return b.items.map(plain).join(" ");
    case "steps":
      return b.items.map((s) => `${plain(s.title)} ${plain(s.text)}`).join(" ");
    case "callout":
      return `${plain(b.title ?? "")} ${plain(b.text)}`;
    case "table":
      return [...b.head, ...b.rows.flat()].map(plain).join(" ");
    case "flow":
      return b.steps.map((s) => `${s.label} ${s.sub ?? ""}`).join(" ");
    case "image":
      return `${b.alt} ${b.caption ?? ""}`;
    case "terms":
      return b.items.map((t) => `${t.term} ${plain(t.text)}`).join(" ");
  }
}

// One entry per section, for the search box.
export function buildSearchIndex(): SearchEntry[] {
  return DOC_PAGES.flatMap((p) =>
    p.sections.map((s) => ({
      slug: p.slug,
      pageTitle: p.title,
      group: p.group,
      sectionId: s.id,
      sectionTitle: s.title,
      text: s.blocks.map(blockText).join(" ").replace(/\s+/g, " ").trim(),
    }))
  );
}
