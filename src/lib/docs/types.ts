// The public user guide (/documentation) is written as plain data so it is easy
// to edit and so the search box can index it. Strings may use **bold**, `code`
// and [link text](/path) inline.

export type Block =
  | { t: "p"; text: string }
  | { t: "h3"; text: string }
  | { t: "ul"; items: string[] }
  | { t: "ol"; items: string[] }
  | { t: "steps"; items: { title: string; text: string }[] }
  | { t: "callout"; tone: "note" | "tip" | "warn"; title?: string; text: string }
  | { t: "table"; head: string[]; rows: string[][] }
  | { t: "flow"; steps: { label: string; sub?: string }[] }
  | { t: "image"; src: string; alt: string; caption?: string }
  | { t: "terms"; items: { term: string; text: string }[] };

export type DocSection = { id: string; title: string; blocks: Block[] };

export type DocPage = {
  slug: string;
  group: string;
  title: string;
  summary: string;
  sections: DocSection[];
};

export type SearchEntry = {
  slug: string;
  pageTitle: string;
  group: string;
  sectionId: string;
  sectionTitle: string;
  text: string;
};
