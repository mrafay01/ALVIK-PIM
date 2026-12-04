import type { DocPage } from "../types";
import { shot } from "./shot";

const G = "Getting started";

export const GETTING_STARTED: DocPage[] = [
  // ------------------------------------------------------------------ welcome
  {
    slug: "welcome",
    group: G,
    title: "Welcome to Alvik PIM",
    summary: "What PIM is, how a product moves through it, and what is in the menu.",
    sections: [
      {
        id: "what-is-pim",
        title: "What is PIM?",
        blocks: [
          {
            t: "p",
            text: "**PIM** means **Product Information Management**. Alvik PIM is one web app for everything you know about the products you sell, and for the purchase orders (POs) you place with vendors to get them. It replaces the master spreadsheet, the per-vendor sheets and the email trail with a single shared place.",
          },
          {
            t: "ol",
            items: [
              "**One true list of products.** The **Catalog** is the source of truth for prices, sizes and materials.",
              "**Nothing goes in unchecked.** Vendor information is reviewed by a person first. If a new vendor sheet disagrees with the Catalog on a weight or size, PIM raises a **conflict** instead of overwriting it.",
              "**Every file has one home.** Photos, videos and order documents live in your file storage (Microsoft SharePoint). PIM keeps the link, never a second copy.",
            ],
          },
          shot("dashboard", "The Dashboard shows what needs attention today."),
        ],
      },
      {
        id: "journey",
        title: "The journey of a product",
        blocks: [
          {
            t: "flow",
            steps: [
              { label: "Vendor price list", sub: "a PI file or a hand-typed quote" },
              { label: "Quote review", sub: "check every row" },
              { label: "Commit", sub: "creates items and an order" },
              { label: "Un-Verified Items", sub: "add photos and details" },
              { label: "Submit to catalog", sub: "when complete" },
              { label: "Approval", sub: "an administrator" },
              { label: "Catalog", sub: "the source of truth" },
            ],
          },
          {
            t: "p",
            text: "An **item** is a product (SKU, name, details, price, pictures). A **purchase order** is one order placed with one vendor, usually containing many items. Items also arrive by a **Monday.com import**, or go straight into the Catalog through an administrator's **Master File import** or **New catalog item**.",
          },
        ],
      },
      {
        id: "whats-in-pim",
        title: "What is in the menu",
        blocks: [
          {
            t: "table",
            head: ["Area", "What it is for"],
            rows: [
              ["**Dashboard**", "Open orders, items waiting for review, missing photos."],
              ["**Purchase Orders**", "Every vendor order, its stage, documents and checklist. Contains **Quotes**, **Un-Verified Items** and (administrators) **Monday Import**."],
              ["**Catalog**", "The verified product list. Browse, add, export; administrators also import and fix flagged rows."],
              ["**Images**", "Product photos and videos, and whether each link still works."],
              ["**Documentation, Help & Support, Settings**", "This guide, a way to ask for help, and your account and email preferences."],
            ],
          },
          {
            t: "callout",
            tone: "note",
            title: "A missing button is normal",
            text: "You only see what your role allows. If a screen described here is not on yours, ask an administrator. PIM is not a storefront, a payment tool, a chat tool or a stock counter.",
          },
        ],
      },
    ],
  },

  // --------------------------------------------------------------- signing in
  {
    slug: "signing-in",
    group: G,
    title: "Signing in and your account",
    summary: "Signing in, the Dashboard, moving around and Settings.",
    sections: [
      {
        id: "sign-in",
        title: "Signing in",
        blocks: [
          {
            t: "ol",
            items: [
              "Open the app and enter the email and password your administrator gave you.",
              "If two-step sign-in is on, type the short code PIM emails you. It works once and expires after a few minutes.",
            ],
          },
          shot("login", "The sign-in screen."),
          {
            t: "callout",
            tone: "note",
            text: "After several wrong passwords PIM asks you to wait about a minute. Your account is not locked for good.",
          },
        ],
      },
      {
        id: "dashboard",
        title: "The Dashboard and the menu",
        blocks: [
          {
            t: "terms",
            items: [
              { term: "Summary tiles", text: "Open orders, items ready to publish, items added this week, things waiting on someone." },
              { term: "Purchase order pipeline", text: "Open orders counted by stage. Click a stage to see them." },
              { term: "Needs attention", text: "Quotes to review, conflicts, items awaiting approval, overdue orders." },
              { term: "Catalog health and image coverage", text: "How many items are complete, and how many have their required photos." },
            ],
          },
          {
            t: "ul",
            items: [
              "The menu on the left lists every area you can use. **Purchase Orders** and **Catalog** open small lists underneath.",
              "Filters live in the page address, so you can bookmark a filtered list or send the link to a colleague.",
              "The sun and moon button switches between Dark, Light and System themes.",
            ],
          },
        ],
      },
      {
        id: "account",
        title: "Settings",
        blocks: [
          {
            t: "p",
            text: "**Settings** holds your profile, **Notifications** (see [Email notifications](/documentation/notifications)), **Change password**, **Change email** and **Sign out of other devices**. Passwords need at least 10 characters with a letter and a number.",
          },
          shot("settings", "Settings: profile, notifications and password."),
        ],
      },
    ],
  },

  // -------------------------------------------------------------------- roles
  {
    slug: "roles",
    group: G,
    title: "Roles and administration",
    summary: "What each role can do, managing users and record requirements.",
    sections: [
      {
        id: "roles-overview",
        title: "One role per person",
        blocks: [
          {
            t: "p",
            text: "Every person has one **role**. It decides which screens and buttons they get, and the server enforces it too.",
          },
          {
            t: "table",
            head: ["Role", "Can do"],
            rows: [
              ["**Administrator** / **Developer**", "Everything: users, Master File import, flagged rows, Monday.com import, approving items, moving an order back a stage. (Only one Developer account exists.)"],
              ["**Buying & Purchasing**", "Move orders through stages, tick the checklist, work on quotes and items, upload images, export the Catalog."],
              ["**Buyer / Merchandiser**", "Import and review quotes, edit items, export the Catalog, view orders."],
              ["**Catalog Manager**", "Add Catalog items, submit items, resolve conflicts, edit items, review quotes, export."],
              ["**Photography**", "View items and Images; upload photos and videos."],
              ["**Warehouse Receiving**", "Gets email alerts when a shipment is on its way. A receiving screen is planned."],
              ["**Viewer**", "Read-only access to the Dashboard, Catalog, items, images, orders and quotes."],
            ],
          },
        ],
      },
      {
        id: "adding-users",
        title: "Users & Roles (administrators)",
        blocks: [
          {
            t: "p",
            text: "Open **Settings → Users & Roles** to add a person, change their role (they are signed out so it takes effect at once), deactivate or reactivate them, or reset their password. You cannot change your own role or deactivate yourself.",
          },
          shot("users", "Users & Roles."),
        ],
      },
      {
        id: "record-requirements",
        title: "Record requirements (administrators)",
        blocks: [
          {
            t: "p",
            text: "**Settings → Record requirements** decides what an item needs before it counts as complete. A SKU, category, price and main image are always required. Material, side images and model images can each be switched on or off to suit what you sell.",
          },
          shot("record-requirements", "Record requirements."),
          {
            t: "callout",
            tone: "note",
            text: "Saving re-checks every item at once, so the Complete and Incomplete counts change to match. No photos, prices or details are changed.",
          },
        ],
      },
    ],
  },

  // ----------------------------------------------------------------- glossary
  {
    slug: "glossary",
    group: G,
    title: "Words used in PIM",
    summary: "Plain-language meanings for the terms you will see on screen.",
    sections: [
      {
        id: "words",
        title: "Glossary",
        blocks: [
          {
            t: "terms",
            items: [
              { term: "Item", text: "One product record: SKU, name, category, details, price and media." },
              { term: "SKU", text: "The unique code for one product or variation, also called the item number. The part before the first hyphen is the **base SKU**; variations (`TS1001-BLK`, `TS1001-WHT`) share it and form a **family**." },
              { term: "Catalog", text: "The verified list of products. The source of truth." },
              { term: "Un-Verified item", text: "An item from a vendor that is not yet approved into the Catalog." },
              { term: "MSRP", text: "Suggested retail price. The latest MSRP is the current price." },
              { term: "Master File", text: "Your existing master product spreadsheet, which an administrator can import." },
              { term: "Complete record", text: "An item with every required detail and image, so it can be submitted to the Catalog." },
              { term: "PI / Quote", text: "A vendor's price list (proforma invoice), or a hand-typed list, brought into PIM and waiting for review." },
              { term: "PO", text: "Purchase order: one order with one vendor. Its number is its name, for example `22906`; \"PO-22906\" is only a label." },
              { term: "Stage", text: "Where a purchase order is, from Waiting for sample PO to Shipment received." },
              { term: "Checklist", text: "Six tasks that must be done before an order can be Ready to ship." },
              { term: "Flagged", text: "A value PIM could not accept as written. A person needs to fix it." },
              { term: "Commit", text: "Save reviewed rows for real. Before that, nothing has changed." },
              { term: "Conflict", text: "A vendor sheet that disagrees with a protected fact (weights, sizes, vendor item number) already in the Catalog." },
              { term: "Pending approval", text: "Submitted to the Catalog and waiting for an administrator." },
              { term: "SharePoint / Monday.com", text: "Your file storage, and the optional task board PIM can read orders from." },
            ],
          },
        ],
      },
    ],
  },
];
