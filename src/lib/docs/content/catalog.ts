import type { DocPage } from "../types";
import { shot } from "./shot";

const G = "Catalog";

export const CATALOG: DocPage[] = [
  // ----------------------------------------------------------------- overview
  {
    slug: "catalog",
    group: G,
    title: "The Catalog",
    summary: "Browse, search and filter the verified list of products.",
    sections: [
      {
        id: "browse",
        title: "Browsing and searching",
        blocks: [
          {
            t: "p",
            text: "The Catalog is the verified list of every product you sell. If it disagrees with a spreadsheet, the Catalog is right. Four cards at the top count the items that are in the Catalog, complete, pending approval and inactive.",
          },
          shot("catalog", "The Catalog list with its filters."),
          {
            t: "ul",
            items: [
              "**Search** by SKU, title or barcode.",
              "**Tabs**: All, Incomplete only, Pending approval, Show only variations, Inactive only.",
              "**Filters** for category, brand, finish and price range; **Sort** from the sort menu.",
            ],
          },
          {
            t: "table",
            head: ["Marker on a row", "Meaning"],
            rows: [
              ["Green tick", "The record is complete."],
              ["Amber triangle", "Something is missing. Click it to see what."],
              ["**Pending** / **Approve**", "Waiting for approval. Only administrators see Approve."],
              ["Shield with a number", "That many conflicts are waiting on this item."],
            ],
          },
          {
            t: "p",
            text: "Tick rows to **Export selected**, or choose **Export all N matching** to take everything that fits your filters. See [Imports and exports](/documentation/files-in-and-out).",
          },
        ],
      },
    ],
  },

  // ---------------------------------------------------------------- add items
  {
    slug: "adding-items",
    group: G,
    title: "Adding items to the Catalog",
    summary: "Creating a product with its variations by hand.",
    sections: [
      {
        id: "new-item",
        title: "New catalog item",
        blocks: [
          {
            t: "p",
            text: "Use **Catalog → New catalog item** for a product that does not come from a vendor quote. It goes straight into the Catalog. Catalog Managers and Administrators can use it.",
          },
          shot("catalog-new", "New catalog item."),
          {
            t: "steps",
            items: [
              { title: "Product", text: "Base SKU, category, brand, title, description, material, finish and barcode. Category, brand, material and finish are free text with suggestions from values you already use." },
              { title: "Price", text: "MSRP is the current price. Pricing is shared by every variation." },
              { title: "Variations", text: "Add a suffix per version, such as `BLK` and `WHT`. PIM joins it to the base SKU (`TS1001-BLK`) and creates one item for each." },
              { title: "Save", text: "The button stays busy until the new items appear in the Catalog." },
            ],
          },
          {
            t: "callout",
            tone: "note",
            text: "SKUs are not case sensitive: `a1234` and `A1234` are the same SKU. Each variation has its own photos.",
          },
        ],
      },
    ],
  },

  // ---------------------------------------------------------------- item page
  {
    slug: "item-page",
    group: G,
    title: "The item page and approvals",
    summary: "Everything about one product, and how an Un-Verified item reaches the Catalog.",
    sections: [
      {
        id: "layout",
        title: "What you see on an item page",
        blocks: [
          {
            t: "p",
            text: "Click a SKU anywhere in the app to open the full record for that product.",
          },
          shot("item", "An item page."),
          {
            t: "ul",
            items: [
              "**Pricing**: the current price and every price it has had. Changing a price adds an entry; old ones are kept.",
              "**Specs** and **Variations**: the facts and every sibling sharing the base SKU.",
              "**Marketplace descriptions**: one text per sales channel.",
              "**Media**: photos and videos by kind, with an upload area.",
              "**Change history**: for Catalog items, a log of changes to protected facts.",
              "**Edit** changes details; **Active** switches an item off without deleting it.",
            ],
          },
          {
            t: "callout",
            tone: "warn",
            title: "If you change a SKU",
            text: "Photos stay in the folder named after the old SKU. Tell whoever manages your files first.",
          },
        ],
      },
      {
        id: "submit",
        title: "Submit and approve",
        blocks: [
          {
            t: "flow",
            steps: [
              { label: "Un-Verified item" },
              { label: "Record complete" },
              { label: "Submit to catalog", sub: "Catalog Manager or Administrator" },
              { label: "Pending approval" },
              { label: "Approve", sub: "Administrator" },
              { label: "In the Catalog" },
            ],
          },
          {
            t: "p",
            text: "On an item that is not yet in the Catalog, the **Submit to catalog** card lists what is still missing: a permanent SKU, category, price, a main image and, if required, material and side or model images. When everything is ticked, press **Submit to catalog**. An administrator then opens **Catalog → Pending approval** and presses **Approve**.",
          },
        ],
      },
    ],
  },

  // ---------------------------------------------------------------- conflicts
  {
    slug: "conflicts",
    group: G,
    title: "Conflicts: when a vendor sheet disagrees",
    summary: "How PIM protects Catalog facts and how to settle a disagreement.",
    sections: [
      {
        id: "why",
        title: "Why conflicts exist",
        blocks: [
          {
            t: "p",
            text: "Vendors send the same product again and again and the numbers do not always match. So some facts are **protected**: **weights**, **sizes and measurements**, and the **vendor's item number**. When a new vendor sheet disagrees with one of them on a Catalog item, PIM keeps the Catalog value and opens a conflict. Everything else (prices, descriptions, colour) simply merges.",
          },
        ],
      },
      {
        id: "resolving",
        title: "Settling a conflict",
        blocks: [
          {
            t: "p",
            text: "Open **Catalog → Conflicts** (Catalog Managers and Administrators). Each conflict shows the Catalog value beside the vendor's value.",
          },
          shot("conflicts", "Conflicts: Catalog value next to the vendor's value."),
          {
            t: "table",
            head: ["Button", "What happens"],
            rows: [
              ["**Keep catalog**", "The Catalog value stays; the conflict closes."],
              ["**Accept PI**", "The vendor's value replaces the Catalog value."],
              ["**Custom…**", "Type a third, correct value."],
            ],
          },
          {
            t: "p",
            text: "Every decision is written to the item's Change history.",
          },
        ],
      },
    ],
  },
];
