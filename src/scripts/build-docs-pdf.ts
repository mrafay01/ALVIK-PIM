// Builds the user guide as a PDF: public/docs-files/Alvik-PIM-User-Guide.pdf
//
//   npm run docs:pdf
//
// It prints the same content the /documentation website uses (src/lib/docs) with Edge or
// Chrome (playwright-core, no browser download), then uses PyMuPDF (`pip install pymupdf`)
// to read where each page landed so the contents list has real page numbers, and to add
// bookmarks. Screenshots come from public/docs. Re-run after the text or pictures change.
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { pathToFileURL } from "node:url";
import { chromium } from "playwright-core";
import { DOC_GROUPS, DOC_PAGES, pagesInGroup } from "@/lib/docs";
import type { Block, DocPage } from "@/lib/docs/types";

const ROOT = process.cwd();
const OUT_DIR = path.join(ROOT, "public", "docs-files");
const OUT_FILE = path.join(OUT_DIR, "Alvik-PIM-User-Guide.pdf");
const LOGO = pathToFileURL(path.join(ROOT, "public", "logos", "Alvik Logo v2 - Dark.png")).href;
const IMG_DIR = path.join(ROOT, "public");
const PY = process.env.PYTHON || "python";
const TOOLS = path.join(ROOT, "src", "scripts", "docs-pdf-tools.py");
const COVER_PAGES = 1;

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const inline = (s: string) =>
  esc(s)
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_m, t: string, href: string) => {
      const m = /^\/documentation\/?([\w-]*)/.exec(href);
      return m ? `<a href="#ch-${m[1] || DOC_PAGES[0].slug}">${t}</a>` : t;
    })
    .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
    .replace(/`([^`]+)`/g, "<code>$1</code>");

function block(b: Block): string {
  switch (b.t) {
    case "p":
      return `<p>${inline(b.text)}</p>`;
    case "h3":
      return `<h3>${esc(b.text)}</h3>`;
    case "ul":
      return `<ul>${b.items.map((i) => `<li>${inline(i)}</li>`).join("")}</ul>`;
    case "ol":
      return `<ol>${b.items.map((i) => `<li>${inline(i)}</li>`).join("")}</ol>`;
    case "steps":
      return `<ol>${b.items.map((s) => `<li><strong>${inline(s.title)}.</strong> ${inline(s.text)}</li>`).join("")}</ol>`;
    case "callout":
      return `<div class="callout ${b.tone}"><div class="callout-title">${esc(b.title ?? (b.tone === "warn" ? "Careful" : b.tone === "tip" ? "Tip" : "Note"))}</div><p>${inline(b.text)}</p></div>`;
    case "table":
      return `<div class="table-wrap"><table><thead><tr>${b.head.map((h) => `<th>${esc(h)}</th>`).join("")}</tr></thead><tbody>${b.rows
        .map((r) => `<tr>${r.map((c) => `<td>${inline(c)}</td>`).join("")}</tr>`)
        .join("")}</tbody></table></div>`;
    case "flow":
      return `<div class="flow">${b.steps
        .map((s) => `<span class="step"><b>${esc(s.label)}</b>${s.sub ? `<small>${esc(s.sub)}</small>` : ""}</span>`)
        .join('<span class="arrow">›</span>')}</div>`;
    case "terms":
      return `<dl>${b.items.map((t) => `<div><dt>${esc(t.term)}</dt><dd>${inline(t.text)}</dd></div>`).join("")}</dl>`;
    case "image":
      return `<figure><img src="${b.src.startsWith("/") ? pathToFileURL(path.join(IMG_DIR, b.src)).href : b.src}" alt="${esc(b.alt)}" />${b.caption ? `<figcaption>${esc(b.caption)}</figcaption>` : ""}</figure>`;
  }
}

type Chapter = { label: string; page: DocPage };
const parts = DOC_GROUPS.map((g, gi) => ({
  title: g.name,
  chapters: pagesInGroup(g.name).map((page, ci): Chapter => ({ label: `${gi + 1}.${ci + 1}`, page })),
}));
const chapterId = (p: DocPage) => `ch-${p.slug}`;
const secId = (p: DocPage, id: string) => `${p.slug}--${id}`;

const CSS = `
:root { --ink:#1b1d1f; --soft:#555a5e; --faint:#8a8f93; --accent:#4d7a15; --accent-bg:#f0f6e4; --line:#e3e5e7; --line2:#cfd2d5; --sunken:#f6f7f7; --good:#2f7a56; --good-bg:#e3f1ea; --warn:#b8622f; --warn-bg:#f8e9df; }
* { box-sizing: border-box; }
html { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
html, body { margin: 0; }
body { font-family: "Segoe UI", Arial, sans-serif; font-size: 10.2pt; line-height: 1.55; color: var(--ink); }
h1,h2,h3 { color: var(--ink); line-height: 1.25; break-after: avoid; }
a { color: var(--accent); text-decoration: none; }
code { font-family: Consolas, monospace; font-size: 0.88em; background: var(--sunken); border: 1px solid var(--line); border-radius: 4px; padding: 0 3px; }
.cover { height: 296mm; margin: 0; padding: 0 26mm; display: flex; flex-direction: column; justify-content: center; background: #17191b; color: #f1f1ef; position: relative; }
.cover img { width: 70mm; margin-bottom: 14mm; }
.cover .bar { width: 28mm; height: 3mm; background: #8DCA37; border-radius: 2mm; margin-bottom: 8mm; }
.cover h1 { color: #fff; font-size: 40pt; margin: 0 0 4mm; }
.cover .sub { font-size: 16pt; color: #8DCA37; font-weight: 600; margin: 0 0 10mm; }
.cover .lede { font-size: 12pt; color: #c9cccf; max-width: 125mm; margin: 0; }
.cover .foot { position: absolute; bottom: 24mm; left: 26mm; font-size: 9.5pt; color: #8a8f93; }
.toc h1 { font-size: 24pt; margin: 0 0 6mm; }
.toc .part { font-weight: 700; font-size: 10pt; color: var(--accent); text-transform: uppercase; letter-spacing: .06em; margin: 5mm 0 1.5mm; }
.toc .row { display: flex; align-items: baseline; gap: 2mm; padding: .7mm 0; break-inside: avoid; }
.toc .row a { color: var(--ink); }
.toc .dots { flex: 1; border-bottom: 1px dotted var(--line2); transform: translateY(-1.2mm); }
.toc .pg { color: var(--soft); min-width: 7mm; text-align: right; }
.toc .ch { font-weight: 700; margin-top: 1.2mm; }
.toc .ch .n { color: var(--accent); display: inline-block; min-width: 9mm; }
.toc .sub { padding-left: 11mm; font-size: 9pt; color: var(--soft); }
.toc .sub a { color: var(--soft); }
.chapter { break-before: page; }
.chapter .kicker { font-size: 8.8pt; font-weight: 700; color: var(--accent); letter-spacing: .1em; text-transform: uppercase; margin-bottom: 2mm; }
.chapter > h1 { font-size: 21pt; margin: 0 0 3mm; }
.chapter > h1 .num { color: var(--accent); margin-right: 3mm; }
.chapter .lead { font-size: 11.4pt; color: var(--soft); margin: 0 0 5mm; }
.chapter h2 { font-size: 14.5pt; margin: 7mm 0 2.5mm; padding-top: 3.5mm; border-top: 1px solid var(--line); }
.chapter h3 { font-size: 11.5pt; margin: 5mm 0 2mm; }
p { margin: 0 0 3mm; orphans: 3; widows: 3; }
ul, ol { margin: 0 0 3.5mm; padding-left: 5.5mm; }
li { margin: 1mm 0; }
.table-wrap { margin: 0 0 4.5mm; border: 1px solid var(--line); border-radius: 6px; overflow: hidden; }
table { width: 100%; border-collapse: collapse; font-size: 8.9pt; line-height: 1.45; }
thead { display: table-header-group; }
th { text-align: left; background: var(--sunken); font-size: 7.6pt; text-transform: uppercase; letter-spacing: .04em; color: var(--faint); padding: 2mm 2.6mm; border-bottom: 1px solid var(--line2); }
td { padding: 1.9mm 2.6mm; border-bottom: 1px solid var(--line); vertical-align: top; }
tr { break-inside: avoid; }
tr:last-child td { border-bottom: 0; }
figure { margin: 4mm 0 5mm; break-inside: avoid; text-align: center; }
figure img { width: 100%; height: auto; border: 1px solid var(--line2); border-radius: 5px; box-shadow: 0 1px 6px rgba(0,0,0,.12); }
figcaption { margin-top: 1.8mm; font-size: 8.4pt; color: var(--faint); }
.flow { display: flex; flex-wrap: wrap; align-items: stretch; gap: 1.5mm; margin: 0 0 4mm; padding: 3mm; border: 1px solid var(--line); border-radius: 6px; background: var(--sunken); break-inside: avoid; }
.flow .step { background: #fff; border: 1px solid var(--line); border-radius: 4px; padding: 1.5mm 2.5mm; font-size: 8.6pt; }
.flow .step b { display: block; } .flow .step small { color: var(--faint); font-size: 7.4pt; }
.flow .arrow { align-self: center; color: var(--faint); }
dl { margin: 0 0 4mm; border: 1px solid var(--line); border-radius: 6px; }
dl > div { display: flex; gap: 4mm; padding: 2mm 3mm; border-bottom: 1px solid var(--line); break-inside: avoid; }
dl > div:last-child { border-bottom: 0; }
dt { font-weight: 700; width: 38mm; flex: none; } dd { margin: 0; }
.callout { margin: 0 0 4mm; padding: 2.4mm 4mm .4mm; border-radius: 6px; border: 1px solid var(--line); border-left-width: 1.2mm; background: var(--sunken); break-inside: avoid; }
.callout-title { font-size: 7.6pt; font-weight: 800; text-transform: uppercase; letter-spacing: .1em; margin-bottom: 1mm; }
.callout.note { border-left-color: var(--accent); background: var(--accent-bg); } .callout.note .callout-title { color: var(--accent); }
.callout.tip { border-left-color: var(--good); background: var(--good-bg); } .callout.tip .callout-title { color: var(--good); }
.callout.warn { border-left-color: var(--warn); background: var(--warn-bg); } .callout.warn .callout-title { color: var(--warn); }
`;

const html = (body: string, title: string) =>
  `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>${esc(title)}</title><style>${CSS}</style></head><body>${body}</body></html>`;

function coverHtml(): string {
  const date = new Date().toLocaleDateString("en-GB", { month: "long", year: "numeric" });
  return html(
    `<div class="cover"><img src="${LOGO}" alt="" /><div class="bar"></div><h1>Alvik PIM</h1><div class="sub">User guide</div>
     <p class="lede">The product information and purchase order system: the main screens and how to use them, with a picture of each.</p>
     <div class="foot">${date}</div></div>`,
    "Alvik PIM User Guide"
  );
}

function bodyHtml(pages: Map<string, number>): string {
  const num = (k: string) => (pages.has(k) ? String(pages.get(k)) : "00");
  let out = `<div class="toc"><h1>Contents</h1>`;
  parts.forEach((part, pi) => {
    out += `<div class="part">Part ${pi + 1} · ${esc(part.title)}</div>`;
    for (const ch of part.chapters) {
      out += `<div class="row ch"><a href="#${chapterId(ch.page)}"><span class="n">${ch.label}</span>${esc(ch.page.title)}</a><span class="dots"></span><span class="pg">${num(chapterId(ch.page))}</span></div>`;
      for (const s of ch.page.sections) {
        const id = secId(ch.page, s.id);
        out += `<div class="row sub"><a href="#${id}">${esc(s.title)}</a><span class="dots"></span><span class="pg">${num(id)}</span></div>`;
      }
    }
  });
  out += `</div>`;
  parts.forEach((part, pi) => {
    for (const ch of part.chapters) {
      out += `<section class="chapter" id="${chapterId(ch.page)}"><div class="kicker">Part ${pi + 1} · ${esc(part.title)}</div>
        <h1><span class="num">${ch.label}</span>${esc(ch.page.title)}</h1><p class="lead">${esc(ch.page.summary)}</p>
        ${ch.page.sections.map((s) => `<h2 id="${secId(ch.page, s.id)}">${esc(s.title)}</h2>${s.blocks.map(block).join("")}`).join("")}</section>`;
    }
  });
  return html(out, "Alvik PIM User Guide");
}

async function printPdf(htmlText: string, file: string, outlineOn: boolean) {
  const tmp = path.join(os.tmpdir(), `alvik-guide-${process.pid}-${path.basename(file)}.html`);
  fs.writeFileSync(tmp, htmlText, "utf8");
  let browser;
  for (const channel of ["msedge", "chrome"]) {
    try {
      browser = await chromium.launch({ channel });
      break;
    } catch {
      /* try next */
    }
  }
  if (!browser) throw new Error("Could not start Microsoft Edge or Google Chrome.");
  try {
    const page = await browser.newPage();
    await page.goto(pathToFileURL(tmp).href, { waitUntil: "networkidle", timeout: 120_000 });
    await page.pdf({
      path: file,
      format: "A4",
      printBackground: true,
      margin: outlineOn ? { top: "18mm", bottom: "20mm", left: "18mm", right: "18mm" } : { top: "0", bottom: "0", left: "0", right: "0" },
      outline: outlineOn,
      tagged: true,
    });
  } finally {
    await browser.close();
    fs.rmSync(tmp, { force: true });
  }
}

const outline = (pdf: string): [number, string, number][] =>
  JSON.parse(execFileSync(PY, ["-I", TOOLS, "outline", pdf], { encoding: "utf8" }));

// Chapter titles are level 1 in the PDF outline and sections level 2, in the same order as the contents.
function pageMap(toc: [number, string, number][]): Map<string, number> {
  const map = new Map<string, number>();
  const chapters = parts.flatMap((p) => p.chapters);
  const h1 = toc.filter(([l, t]) => l === 1 && /^\d+\.\d+/.test(t.trim()));
  if (h1.length !== chapters.length) throw new Error(`Expected ${chapters.length} chapters in the outline, found ${h1.length}.`);
  let ci = -1;
  let si = 0;
  for (const [lvl, title, pg] of toc) {
    if (lvl === 1 && /^\d+\.\d+/.test(title.trim())) {
      ci++;
      si = 0;
      map.set(chapterId(chapters[ci].page), pg + COVER_PAGES);
    } else if (lvl === 2 && ci >= 0) {
      const s = chapters[ci].page.sections[si++];
      if (s) map.set(secId(chapters[ci].page, s.id), pg + COVER_PAGES);
    }
  }
  return map;
}

async function main() {
  fs.mkdirSync(OUT_DIR, { recursive: true });
  const work = fs.mkdtempSync(path.join(os.tmpdir(), "alvik-guide-"));
  const cover = path.join(work, "cover.pdf");
  const pass1 = path.join(work, "body1.pdf");
  const pass2 = path.join(work, "body2.pdf");
  console.log("Printing the cover…");
  await printPdf(coverHtml(), cover, false);
  console.log("Pass 1: finding where each chapter starts…");
  await printPdf(bodyHtml(new Map()), pass1, true);
  const pages = pageMap(outline(pass1));
  console.log("Pass 2: printing with page numbers…");
  await printPdf(bodyHtml(pages), pass2, true);
  const again = pageMap(outline(pass2));
  if ([...pages].some(([k, v]) => again.get(k) !== v)) await printPdf(bodyHtml(again), pass2, true);
  const res = execFileSync(PY, ["-I", TOOLS, "merge", cover, pass2, OUT_FILE, "Alvik PIM User Guide"], { encoding: "utf8" });
  fs.rmSync(work, { recursive: true, force: true });
  console.log(`Done: ${path.relative(ROOT, OUT_FILE)} (${(fs.statSync(OUT_FILE).size / 1048576).toFixed(1)} MB, ${JSON.parse(res).pages} pages)`);
}

main().catch((e) => {
  console.error(e instanceof Error ? e.message : e);
  process.exit(1);
});
