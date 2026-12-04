import type { DocPage } from "../types";
import { shot } from "./shot";

const G = "Purchase Orders";

export const PURCHASE_ORDERS: DocPage[] = [
  // -------------------------------------------------------------------- list
  {
    slug: "purchase-orders",
    group: G,
    title: "Purchase orders and their stages",
    summary: "Finding an order, moving it forward and finishing the checklist.",
    sections: [
      {
        id: "finding",
        title: "One order, one PO",
        blocks: [
          {
            t: "p",
            text: "A **purchase order** (PO) is one order with one vendor, named by the plain number your team uses, for example `22906`. \"PO-22906\" is only a label; searching for either works. An uploaded file, a typed quote and a Monday.com order with the same number all land in the **same** PO.",
          },
          shot("purchase-orders", "The Purchase Orders list: search, stage filter and open or closed view."),
        ],
      },
      {
        id: "stages",
        title: "The stages",
        blocks: [
          {
            t: "flow",
            steps: [
              { label: "Waiting for sample PO", sub: "sample orders only" },
              { label: "Negotiating", sub: "optional" },
              { label: "Send to vendor" },
              { label: "PI confirmed pending" },
              { label: "PI confirmed", sub: "in production" },
              { label: "In transit" },
              { label: "Ready to ship" },
              { label: "Shipment received" },
            ],
          },
          {
            t: "p",
            text: "Orders move **forward only**. Buying & Purchasing presses the next-stage button on the order page. An administrator can move an order back one step to fix a mis-click. If two people move the same order at once, only the first change is saved. A PO marked Received or Canceled on your task board is **closed**: read only and left out of \"open\" counts.",
          },
        ],
      },
      {
        id: "checklist",
        title: "The checklist and documents",
        blocks: [
          {
            t: "p",
            text: "All six tasks must be done before an order can reach **Ready to ship**, and a done task cannot be undone there.",
          },
          {
            t: "table",
            head: ["Task", "Done when"],
            rows: [
              ["**Images**", "Product photos have arrived."],
              ["**Data**", "Product details have been received."],
              ["**Pricing**", "Prices are confirmed."],
              ["**Jm updated**", "Your accounting or stock app is updated."],
              ["**On master**", "Products are on your master list."],
              ["**Descriptions**", "Descriptions are written."],
            ],
          },
          {
            t: "p",
            text: "The order page also lists every document: the vendor's price list, confirmations and files copied from Monday.com, all opened from the order's folder in your file storage.",
          },
        ],
      },
    ],
  },

  // ------------------------------------------------------------------- quotes
  {
    slug: "quotes",
    group: G,
    title: "Vendor quotes",
    summary: "Bringing in a vendor price list, reviewing it row by row and committing it.",
    sections: [
      {
        id: "import-file",
        title: "Import a quote",
        blocks: [
          {
            t: "ol",
            items: [
              "Name the vendor's sheet after the order, for example `22906.xlsx`. PIM reads the PO number from the file name.",
              "Open **Purchase Orders → Quotes → Import quote file**, choose the vendor and the file (.xlsx, .xls or .csv).",
              "If the workbook has several sheets, pick the one to use. You do not upload again.",
            ],
          },
          shot("quote-import", "Import quote file."),
          {
            t: "p",
            text: "PIM finds the heading row and matches common headings (item number, price, quantity, material, weight, sizes). Unrecognised columns are kept as custom fields. If a vendor gives prices by email, use **New quote manually** instead; it then works the same way.",
          },
        ],
      },
      {
        id: "review",
        title: "Review and commit",
        blocks: [
          shot("quotes", "The Quotes list. Open a quote to review its rows."),
          {
            t: "table",
            head: ["Row marker", "Meaning"],
            rows: [
              ["**Flagged**", "PIM could not read a value (a price that is not a number, a row with no item number). Fix it in place; the flag clears only when the value is valid."],
              ["**Needs review**", "Nobody has decided yet."],
              ["**Approved** / **Rejected**", "Your decision. Approved rows are saved at commit."],
            ],
          },
          {
            t: "p",
            text: "Use **Approve all unflagged** to accept every clean row at once. Then press **Commit N approved rows**. Until you do, nothing has changed. Commit creates or updates one item per row (new products go to **Un-Verified Items**), raises [conflicts](/documentation/conflicts) for protected facts that differ from the Catalog, attaches the quote to its PO (creating it if needed) and files the document in the order's folder.",
          },
        ],
      },
    ],
  },

  // ---------------------------------------------------------- un-verified items
  {
    slug: "unverified-items",
    group: G,
    title: "Un-Verified Items",
    summary: "New products waiting to be completed and approved into the Catalog.",
    sections: [
      {
        id: "what",
        title: "What to do with them",
        blocks: [
          {
            t: "p",
            text: "**Purchase Orders → Un-Verified Items** holds new products from a committed quote or a Monday.com import. They are real records you can open, edit and add photos to, but they are not yet the trusted list.",
          },
          shot("unverified-items", "Un-Verified Items."),
          {
            t: "ol",
            items: [
              "Open an item and fill in what is missing (category, material, price, details).",
              "Upload main, side and model images, or ask photography to.",
              "When the checklist is ticked, press **Submit to catalog**; an administrator approves it. See [the item page](/documentation/item-page).",
            ],
          },
        ],
      },
    ],
  },

  // ------------------------------------------------------------------- monday
  {
    slug: "monday",
    group: G,
    title: "Monday.com connection",
    summary: "The optional link that reads orders from your board and sends stages back.",
    sections: [
      {
        id: "role-of-monday",
        title: "What it does",
        blocks: [
          {
            t: "p",
            text: "**Monday.com stays your CRM**; PIM never writes chat. An administrator imports orders from **Purchase Orders → Monday Import**: PIM previews the board, you tick the orders you want, and it brings them in in batches, optionally copying each order's files into SharePoint. Orders already in production or later also create an Un-Verified item. In the other direction, PIM sends an order's new stage and checklist to the board, but never to an order that is closed there.",
          },
          {
            t: "callout",
            tone: "note",
            title: "Optional",
            text: "Your administrator sets this up. Everything else in PIM works without it.",
          },
        ],
      },
    ],
  },
];
