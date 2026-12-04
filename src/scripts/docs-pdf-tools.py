"""Helpers for build-docs-pdf.ts. Needs PyMuPDF:  pip install pymupdf

  outline <pdf>                       print the PDF's headings as JSON: [[level, title, page], ...]
  merge <cover> <body> <out> <title>  put the cover in front of the body, add bookmarks + metadata
"""
import json
import re
import sys

import fitz  # PyMuPDF


def outline(path):
    doc = fitz.open(path)
    print(json.dumps(doc.get_toc(simple=True)))


def merge(cover, body, out, title):
    c = fitz.open(cover)
    b = fitz.open(body)
    toc = b.get_toc(simple=True)
    result = fitz.open()
    result.insert_pdf(c)
    result.insert_pdf(b)
    shift = c.page_count

    # Page numbers in the footer equal the page number a PDF viewer shows (the cover is page 1).
    for i in range(shift, result.page_count):
        page = result[i]
        w, h = page.rect.width, page.rect.height
        y = h - 28
        grey = (0.55, 0.54, 0.51)
        page.insert_text((51, y), "Alvik PIM · User guide", fontsize=8, fontname="helv", color=grey)
        label = "Page %d" % (i + 1)
        tw = fitz.get_text_length(label, fontname="helv", fontsize=8)
        page.insert_text((w - 51 - tw, y), label, fontsize=8, fontname="helv", color=grey)

    # Bookmarks: Part > Chapter (1.1 ...) > Section.
    marks = [[1, "Cover", 1]]
    for lvl, t, pg in toc:
        if lvl == 1:
            marks.append([2 if re.match(r"^\d+\.\d+\s", t.strip()) else 1, t.strip(), pg + shift])
        elif lvl == 2:
            marks.append([3, t.strip(), pg + shift])
    fixed, last = [], 0
    for lvl, t, pg in marks:
        lvl = min(lvl, last + 1)
        fixed.append([lvl, t, pg])
        last = lvl
    result.set_toc(fixed)
    result.set_metadata({"title": title, "author": "Alvik", "subject": "Alvik PIM user guide", "keywords": "PIM, catalog, purchase orders, images"})
    result.save(out, garbage=4, deflate=True)
    print(json.dumps({"pages": result.page_count}))


if __name__ == "__main__":
    cmd = sys.argv[1]
    if cmd == "outline":
        outline(sys.argv[2])
    elif cmd == "merge":
        merge(*sys.argv[2:6])
    else:
        raise SystemExit("unknown command")
