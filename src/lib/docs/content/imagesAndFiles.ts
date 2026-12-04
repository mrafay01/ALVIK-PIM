import type { DocPage } from "../types";
import { shot } from "./shot";

export const IMAGES_AND_FILES: DocPage[] = [
  // ------------------------------------------------------------------- images
  {
    slug: "images",
    group: "Images",
    title: "Photos and videos",
    summary: "Uploading media, how files are named, and keeping links healthy.",
    sections: [
      {
        id: "kinds",
        title: "The kinds of media",
        blocks: [
          {
            t: "table",
            head: ["Folder", "File name", "Required?"],
            rows: [
              ["**Main**", "`SKU.jpg`", "Yes"],
              ["**Sides**", "`SKU-S1`, `SKU-S2`, …", "Yes (at least one)*"],
              ["**Models**", "`SKU-M1`, `SKU-M2`, …", "Yes (at least one)*"],
              ["**Lifestyle**", "`SKU-LS1`, …", "Optional"],
              ["**Videos**", "`SKU-V1.mp4`, …", "Optional"],
            ],
          },
          {
            t: "p",
            text: "*An administrator can switch these off in Settings → Record requirements. Images are up to 50 MB each, videos up to 1 GB. Every file name starts with the item's SKU so it cannot land on the wrong product.",
          },
        ],
      },
      {
        id: "uploading",
        title: "Uploading and checking links",
        blocks: [
          {
            t: "p",
            text: "Photography and Buying & Purchasing can upload from the **Media** section of an item page, or from the **Images** page, where each row has an **Upload** button. Files go from your browser straight to your file storage, and PIM picks the conventional file name.",
          },
          shot("images", "The Images page: filter by missing or broken media and upload per row."),
          {
            t: "p",
            text: "Files can be moved or deleted in your storage without PIM knowing. **Check**, **Check this page** and **Check all links** mark each file **ok** or **broken**. A broken image does not count towards a complete record. To open a file you also need access to the storage site; if a link says you lack permission, ask your administrator.",
          },
        ],
      },
    ],
  },

  // --------------------------------------------------------------- files in/out
  {
    slug: "files-in-and-out",
    group: "Imports and exports",
    title: "Imports and exports",
    summary: "Every file you can bring in or take out.",
    sections: [
      {
        id: "overview",
        title: "At a glance",
        blocks: [
          {
            t: "table",
            head: ["Task", "Where", "Who"],
            rows: [
              ["Bring in a vendor price list", "Purchase Orders → Quotes → Import quote file", "Buying, Buyer, Catalog Manager"],
              ["Bring in your product list (Master File)", "Catalog → Import Master File", "Administrator"],
              ["Fix rows with problems", "Catalog → Flagged Items", "Administrator"],
              ["Bring in orders from Monday.com", "Purchase Orders → Monday Import", "Administrator"],
              ["Add photos and videos", "Item page or Images page", "Photography, Buying"],
              ["Take the Catalog out", "Catalog → Export catalog, or tick rows on Catalog", "Buying, Buyer, Catalog Manager"],
            ],
          },
        ],
      },
      {
        id: "master-file",
        title: "Master File and Flagged Items",
        blocks: [
          {
            t: "p",
            text: "The Master File import (administrators) fills the Catalog from your existing product spreadsheet. Every row is read into a review area first; nothing is in the Catalog yet. You then **commit** the clean rows, **send** problem rows to **Flagged Items**, or **exclude** rows you do not want.",
          },
          {
            t: "p",
            text: "**Flagged Items** collects rows with a value that could not be accepted, from every file. Filter by issue, use **Set one value for all** to fix many rows at once, or edit a cell. A fix is checked by the import's own rules, so a flag clears only when the value is valid. Then commit, return or exclude.",
          },
          {
            t: "callout",
            tone: "note",
            title: "Re-importing is safe",
            text: "A SKU already in the Catalog is not a problem: the row updates that item, and the screens say \"Updates\". SKUs match regardless of capital letters.",
          },
        ],
      },
      {
        id: "exporting",
        title: "Exporting the Catalog",
        blocks: [
          {
            t: "p",
            text: "Export writes a spreadsheet in the **same layout as the Master File**, so it can be imported straight back in. Either tick rows on the Catalog page, or upload a one-column list (`SKUs` in cell A1) on **Catalog → Export catalog**. PIM reports whether each SKU is in the Catalog, still Un-Verified, only in an import file, or not found; confirm and download. An optional **Flagged** column says \"No\" or \"Yes: issues\". The limit is 10,000 items.",
          },
          shot("catalog-export", "Export catalog."),
        ],
      },
    ],
  },
];
