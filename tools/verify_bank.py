#!/usr/bin/env python3
"""Validate Data 8 question bank integrity, answer keys, blanks, and FA26 resource coverage."""
import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
BANK_DIR = ROOT / "data" / "exams" / "data8"
TOKEN_RE = re.compile(r"\u27e6([^\u27e7]+)\u27e7")


def main():
    errors = []
    catalog_path = BANK_DIR / "catalog.json"
    if not catalog_path.exists():
        print("ERROR: catalog.json missing")
        return 1

    catalog = json.loads(catalog_path.read_text(encoding="utf-8"))
    if catalog.get("schema_version") != 1:
        errors.append("catalog.json schema_version != 1")

    topic_ids = {t["id"] for t in catalog["python"]["topics"]}
    cat_qids = {q["id"] for q in catalog["python"]["questions"]}
    cat_pids = set(catalog["python"]["problems"].keys())
    auto_set = set(catalog["python"]["auto_gradable"])

    seen_pids = set()
    seen_qids = set()

    for eid, ex in catalog["python"]["exams"].items():
        path = BANK_DIR / ex["kind"] / f"{eid}.json"
        if not path.exists():
            errors.append(f"Missing exam file: {path}")
            continue
        bank = json.loads(path.read_text(encoding="utf-8"))
        if bank.get("schema_version") != 1 or bank.get("language") != "python":
            errors.append(f"{path}: bad schema_version or language")
        if bank.get("exam", {}).get("id") != eid:
            errors.append(f"{path}: exam.id mismatch")

        probs = bank.get("problems", {})
        qs = bank.get("questions", [])
        ak = bank.get("answer_key", {})

        for pid, p in probs.items():
            if pid in seen_pids:
                errors.append(f"Duplicate problem id: {pid}")
            seen_pids.add(pid)
            if p.get("exam") != eid:
                errors.append(f"{pid}: exam field mismatch")
            if "illustration" in p:
                ill = p["illustration"]
                src = ill.get("src") if isinstance(ill, dict) else None
                if not src or not (ROOT / src).exists():
                    errors.append(f"{pid}: missing illustration file {src}")
            code = p.get("code", "")
            blanks_in_code = set(TOKEN_RE.findall(code))
            linked_blanks = {q["blank"] for q in qs if q["problem"] == pid and "blank" in q}
            for b in linked_blanks:
                if b not in blanks_in_code:
                    errors.append(f"{pid}: blank '{b}' not found as ⟦{b}⟧ in problem.code")
            for b in blanks_in_code:
                if b not in linked_blanks:
                    errors.append(f"{pid}: token ⟦{b}⟧ in code has no linked question part")
            if bank.get("exam", {}).get("complete"):
                q_pts = sum(q.get("points", 0) for q in qs if q["problem"] == pid)
                p_pts = p.get("points", 0)
                if abs(q_pts - p_pts) >= 1e-6:
                    errors.append(f"{pid}: question points ({q_pts}) != problem.points ({p_pts})")

        for q in qs:
            qid = q["id"]
            if qid in seen_qids:
                errors.append(f"Duplicate question id: {qid}")
            seen_qids.add(qid)
            if q["problem"] not in probs:
                errors.append(f"{qid}: problem {q['problem']} missing")
            for t in q.get("topics", []):
                if t not in topic_ids:
                    errors.append(f"{qid}: unknown topic {t}")
            if q.get("difficulty") not in ("easy", "medium", "hard"):
                errors.append(f"{qid}: invalid difficulty {q.get('difficulty')}")
            if "illustration" in q:
                ill = q["illustration"]
                src = ill.get("src") if isinstance(ill, dict) else None
                if not src or not (ROOT / src).exists():
                    errors.append(f"{qid}: missing illustration file {src}")

            key = ak.get(qid)
            if not key:
                errors.append(f"{qid}: missing answer_key")
                continue

            qtype = q["type"]
            if qtype == "single_choice":
                choices = q.get("choices", [])
                c = key.get("correct")
                if not isinstance(c, int) or c < 0 or c >= len(choices):
                    errors.append(f"{qid}: invalid single_choice correct index {c}")
                if qid not in auto_set:
                    errors.append(f"{qid}: missing from auto_gradable")
            elif qtype == "multi_select":
                choices = q.get("choices", [])
                c = key.get("correct")
                if not isinstance(c, list) or not c or any((not isinstance(i, int) or i < 0 or i >= len(choices)) for i in c):
                    errors.append(f"{qid}: invalid multi_select correct list {c}")
                if qid not in auto_set:
                    errors.append(f"{qid}: missing from auto_gradable")
            elif qtype in ("short_answer", "code"):
                acc = key.get("accepted")
                if not isinstance(acc, list) or not acc or any(not str(x).strip() for x in acc):
                    errors.append(f"{qid}: missing accepted list")
                if qtype == "short_answer" and qid not in auto_set:
                    errors.append(f"{qid}: short_answer missing from auto_gradable")
            else:
                errors.append(f"{qid}: unsupported type {qtype}")

    if seen_pids != cat_pids:
        errors.append(f"Problem mismatch between catalog and exams: {seen_pids ^ cat_pids}")
    if seen_qids != cat_qids:
        errors.append(f"Question mismatch between catalog and exams: {seen_qids ^ cat_qids}")

    # Verify study guides cover all 14 topics
    sg_text = (ROOT / "data" / "study_guides.js").read_text(encoding="utf-8")
    for tid in topic_ids:
        if f"{tid}:" not in sg_text and f"'{tid}':" not in sg_text:
            errors.append(f"study_guides.js missing topic '{tid}'")

    # Verify fa26_resources.js has all 18 chapters, 71 sections, and 14 discussions
    res_text = (ROOT / "data" / "fa26_resources.js").read_text(encoding="utf-8")
    ch_urls = re.findall(r"https://inferentialthinking\.com/chapters/\d{2}/[^'\"`]+", res_text)
    if len(ch_urls) < 89:  # 18 chapters + 71 sections = 89 URLs
        errors.append(f"fa26_resources.js expected >= 89 textbook URLs, found {len(ch_urls)}")
    disc_urls = re.findall(r"https://data8\.org/fa26/discussions/disc\d{2}/", res_text)
    if len(disc_urls) != 14:
        errors.append(f"fa26_resources.js expected 14 discussion URLs, found {len(disc_urls)}")

    if errors:
        print("VALIDATION FAILED:")
        for e in errors:
            print(" -", e)
        return 1

    print(f"OK: {len(catalog['python']['exams'])} exams, {len(seen_pids)} problems, {len(seen_qids)} questions, {len(topic_ids)} topics, {len(ch_urls)} textbook URLs, {len(disc_urls)} discussions verified.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
