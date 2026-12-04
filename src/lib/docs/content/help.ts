import type { DocPage } from "../types";
import { shot } from "./shot";

const G = "Help";

export const HELP: DocPage[] = [
  // ------------------------------------------------------------ notifications
  {
    slug: "notifications",
    group: G,
    title: "Email notifications",
    summary: "Which emails PIM can send and how to change them.",
    sections: [
      {
        id: "how-it-works",
        title: "How notifications work",
        blocks: [
          {
            t: "p",
            text: "Each person sees only the switches that apply to their role and sets them in **Settings → Notifications**. You are never emailed about something you just did, and bulk jobs such as a big Monday.com import send at most one email every 15 minutes. **Send me a test email** checks that email reaches you.",
          },
          {
            t: "table",
            head: ["Email", "When it is sent"],
            rows: [
              ["An order moves stage", "An order changes stage. Warehouse also hears when it goes In transit or Ready to ship."],
              ["A quote is waiting / committed", "Someone imports a quote, or commits one."],
              ["New items need photos / photos complete", "A commit creates items without pictures, or the last required image is uploaded."],
              ["A vendor PI disagrees with the Catalog", "A commit raises conflicts."],
              ["Waiting for / granted approval", "An item is submitted, or approved into the Catalog."],
              ["A Monday.com import or update fails", "A connection problem needs attention."],
              ["Weekly summary", "Mondays, with counts for your role. Off until you turn it on."],
            ],
          },
          {
            t: "p",
            text: "Security emails (password changed, role changed, account deactivated) are always sent and cannot be turned off.",
          },
        ],
      },
    ],
  },

  // ---------------------------------------------------------- troubleshooting
  {
    slug: "troubleshooting",
    group: G,
    title: "Questions, fixes and support",
    summary: "What common messages mean, and how to get more help.",
    sections: [
      {
        id: "fixes",
        title: "Common messages",
        blocks: [
          {
            t: "table",
            head: ["What you see", "What to do"],
            rows: [
              ["\"Too many attempts\"", "Wait about a minute and try again."],
              ["Signed out suddenly", "An administrator changed your role or deactivated your account. Sign in again."],
              ["\"Your account is read-only\"", "You have the Viewer role. Ask an administrator for another role."],
              ["\"Couldn't reach the server\"", "Check your connection and try again. Nothing was saved."],
              ["An order did not move; asked to refresh", "Someone moved it first. Refresh and check its stage."],
              ["Cannot move an order to Ready to ship", "Finish all six checklist tasks first."],
              ["A row is Flagged", "Correct the marked value. The flag clears when it is valid."],
              ["Submit to catalog is disabled", "The card above it lists what is missing."],
              ["An image shows as broken", "The file was moved or deleted. Upload it again, then run a link check."],
              ["A link says you lack permission", "You need access to the file storage site. Ask an administrator."],
              ["A Master File will not upload", "The hosted app accepts about 4.5 MB. Split the file and import each part."],
            ],
          },
        ],
      },
      {
        id: "support",
        title: "Help & Support",
        blocks: [
          {
            t: "p",
            text: "**Help & Support** in the menu emails the developer as you, so replies come straight to your address (up to five messages an hour). Pick a topic and say which **page** you were on, the **SKU** or **PO number**, what you did, what you expected and what happened, plus the exact error text. Never include a password or a code. For access questions, ask an administrator first.",
          },
          shot("help", "Help & Support."),
        ],
      },
    ],
  },
];
