#!/usr/bin/env python3
"""Download all 18 chapters & 71 sections from inferentialthinking.com locally and build data/textbook_digest.js."""
import concurrent.futures
import html
import json
import re
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
RES_JS = ROOT / "data" / "fa26_resources.js"
OUT_DIR = ROOT / "textbook" / "chapters"
DIGEST_JS = ROOT / "data" / "textbook_digest.js"


def parse_chapters_from_js():
    text = RES_JS.read_text(encoding="utf-8")
    m = re.search(r"const TEXTBOOK_CHAPTERS = \[(.*?)\n  \];", text, re.S)
    if not m:
        raise RuntimeError("Could not locate TEXTBOOK_CHAPTERS in fa26_resources.js")
    block = m.group(1)
    # Extract chapters and sections via regex
    chapters = []
    ch_matches = re.finditer(
        r"num:\s*'(\d+)',\s*title:\s*'([^']+)',\s*url:\s*'([^']+)'.*?sections:\s*\[(.*?)\]",
        block,
        re.S,
    )
    for cm in ch_matches:
        ch_num, ch_title, ch_url, sec_block = cm.groups()
        secs = re.findall(
            r"num:\s*'([^']+)',\s*title:\s*'([^']+)',\s*url:\s*'([^']+)'",
            sec_block,
        )
        chapters.append(
            {
                "num": ch_num,
                "title": ch_title,
                "url": ch_url,
                "sections": [{"num": s[0], "title": s[1], "url": s[2]} for s in secs],
            }
        )
    return chapters


def clean_html_text(fragment):
    fragment = re.sub(r"<script.*?</script>", "", fragment, flags=re.S)
    fragment = re.sub(r"<style.*?</style>", "", fragment, flags=re.S)
    fragment = re.sub(r"<[^>]+>", " ", fragment)
    return re.sub(r"\s+", " ", html.unescape(fragment)).strip()


def fetch_page(url, depth=0):
    req = urllib.request.Request(url, headers={"User-Agent": "Data8-Practice-Builder/1.0"})
    with urllib.request.urlopen(req, timeout=20) as resp:
        raw = resp.read().decode("utf-8", errors="replace")
    meta_r = re.search(r'<meta[^>]+http-equiv=["\']refresh["\'][^>]+content=["\'][^"\']*url=([^"\'>\s]+)', raw, re.I)
    if meta_r and depth < 2:
        from urllib.parse import urljoin
        return fetch_page(urljoin(url, html.unescape(meta_r.group(1))), depth + 1)
    main_m = re.search(r"<main[^>]*>(.*?)</main>", raw, re.S)
    body = main_m.group(1) if main_m else raw

    # Extract paragraphs
    paras = []
    for pm in re.finditer(r"<p[^>]*>(.*?)</p>", body, re.S):
        txt = clean_html_text(pm.group(1))
        if len(txt) >= 35 and not txt.startswith("By ") and "Jupyter Book" not in txt:
            paras.append(txt)

    # Extract code blocks (prefer Python input cells, skip pure HTML/output dumps)
    codes = []
    for pre_m in re.finditer(r"<pre[^>]*>(.*?)</pre>", body, re.S):
        code = html.unescape(re.sub(r"<[^>]+>", "", pre_m.group(1))).strip()
        if not code or len(code) < 12 or len(code) > 900:
            continue
        if any(k in code for k in ("Table", "make_array", "np.", "def ", "percentile", "sample_proportions", "minimize", "for ", "while ")):
            if not code.startswith("<") and "|--" not in code and "rows omitted" not in code:
                codes.append(code)

    return paras, codes


def main():
    chapters = parse_chapters_from_js()
    tasks = []
    for ch in chapters:
        for sec in ch["sections"]:
            tasks.append((ch["num"], sec))

    results = {}
    with concurrent.futures.ThreadPoolExecutor(max_workers=12) as pool:
        future_map = {pool.submit(fetch_page, sec["url"]): (ch_num, sec) for ch_num, sec in tasks}
        for fut in concurrent.futures.as_completed(future_map):
            ch_num, sec = future_map[fut]
            try:
                paras, codes = fut.result()
            except Exception as exc:
                print(f"WARN: failed {sec['url']}: {exc}")
                paras, codes = [], []
            results[sec["num"]] = (paras, codes)

    digest = {}
    total_files = 0
    for ch in chapters:
        ch_dir = OUT_DIR / f"ch{int(ch['num']):02d}"
        ch_dir.mkdir(parents=True, exist_ok=True)
        sec_entries = []
        for sec in ch["sections"]:
            paras, codes = results.get(sec["num"], ([], []))
            slug = re.sub(r"[^a-z0-9]+", "-", sec["title"].lower()).strip("-")
            md_path = ch_dir / f"{sec['num']}-{slug}.md"
            md_lines = [
                f"# {sec['num']} {sec['title']}",
                f"Source: {sec['url']}",
                "",
                "## Key Concepts & Text",
                "",
            ]
            for p in paras[:16]:
                md_lines.append(p)
                md_lines.append("")
            if codes:
                md_lines.append("## Textbook Code Examples")
                md_lines.append("")
                for c in codes[:5]:
                    md_lines.append("```python")
                    md_lines.append(c)
                    md_lines.append("```")
                    md_lines.append("")
            md_path.write_text("\n".join(md_lines), encoding="utf-8")
            total_files += 1

            sec_entries.append(
                {
                    "num": sec["num"],
                    "title": sec["title"],
                    "url": sec["url"],
                    "summary": paras[:3],
                    "codeExamples": codes[:2],
                }
            )
        digest[ch["num"]] = {
            "num": ch["num"],
            "title": ch["title"],
            "url": ch["url"],
            "sections": sec_entries,
        }

    DIGEST_JS.write_text(
        "// Auto-extracted from https://inferentialthinking.com/ via tools/download_textbook.py\n"
        "window.DATA8_TEXTBOOK_DIGEST = "
        + json.dumps(digest, indent=2, ensure_ascii=False)
        + ";\n",
        encoding="utf-8",
    )
    print(f"Downloaded {total_files} textbook sections into {OUT_DIR} and wrote {DIGEST_JS}")


if __name__ == "__main__":
    main()
