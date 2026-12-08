#!/usr/bin/env python3
"""Compile data/exams/data8/catalog.json from the per-exam JSON banks."""
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
BANK_DIR = ROOT / "data" / "exams" / "data8"

TOPICS = [
    {"id": "expressions", "name": "Python, Expressions & Arrays", "blurb": "Ch 1, 3, 4, 5 · Disc 1 · Expressions, strings, make_array, np.arange"},
    {"id": "causality", "name": "Causality & Experiments", "blurb": "Ch 2, 12.2 · Disc 2 · Observational studies, confounding, RCTs"},
    {"id": "tables", "name": "Tables: Filtering & Sorting", "blurb": "Ch 3.4, 6 · Disc 2, 3 · where, are.*, select, sort, take"},
    {"id": "viz", "name": "Visualizations & Histograms", "blurb": "Ch 7 · Disc 3, 4 · Density scale, area = width × height, bar/scatter"},
    {"id": "functions-groups", "name": "Functions, Group, Pivot & Join", "blurb": "Ch 8 · Disc 4, 5 · def, apply, group, pivot, join"},
    {"id": "iteration-chance", "name": "Conditionals, Iteration & Chance", "blurb": "Ch 9 · Disc 5, 6 · if/for, simulations, multiplication & complement rules"},
    {"id": "sampling", "name": "Sampling & Empirical Distributions", "blurb": "Ch 10 · Disc 6 · Probability vs convenience samples, sample(), Law of Averages"},
    {"id": "hypothesis-ab", "name": "Hypothesis & A/B Testing", "blurb": "Ch 11, 12 · Disc 6, 7 · Null/alternative, TVD, p-values, permutation tests"},
    {"id": "bootstrap-ci", "name": "Bootstrap & Confidence Intervals", "blurb": "Ch 13 · Disc 8 · percentile(), resampling with replacement, CI testing"},
    {"id": "normal-clt", "name": "Center, Spread, Normal & CLT", "blurb": "Ch 14 · Disc 9, 10 · Standard units, Chebyshev, 68-95-99.7, CLT, sample size"},
    {"id": "regression", "name": "Correlation & Linear Regression", "blurb": "Ch 15.1–15.4 · Disc 11 · Correlation r, slope/intercept, least squares"},
    {"id": "residuals-inference", "name": "Residuals & Regression Inference", "blurb": "Ch 15.5–16 · Disc 12, 13 · Residual plots, RMSE, bootstrapping slope"},
    {"id": "classification", "name": "k-NN Classification", "blurb": "Ch 17 · Disc 13, 14 · Euclidean distance, train/test split, kNN accuracy"},
    {"id": "bayes", "name": "Updating Probabilities & Bayes", "blurb": "Ch 18 · Disc 14 · Prior, likelihood, posterior, Bayes' Rule, tree diagrams"},
]


def main():
    exam_files = sorted(
        list((BANK_DIR / "mt1").glob("*.json"))
        + list((BANK_DIR / "mt2").glob("*.json"))
        + list((BANK_DIR / "final").glob("*.json"))
        + list((BANK_DIR / "textbook").glob("*.json"))
    )
    exams = {}
    problems = {}
    questions = []
    auto_gradable = []

    for path in exam_files:
        data = json.loads(path.read_text(encoding="utf-8"))
        ex = data["exam"]
        exams[ex["id"]] = ex
        for pid, p in data["problems"].items():
            summary = {
                "exam": p["exam"],
                "number": p["number"],
                "title": p["title"],
                "points": p["points"],
            }
            if "intro" in p:
                summary["intro"] = p["intro"]
            if "outro" in p:
                summary["outro"] = p["outro"]
            problems[pid] = summary

        ak = data.get("answer_key", {})
        for q in data["questions"]:
            qsum = {
                "id": q["id"],
                "problem": q["problem"],
                "label": q["label"],
                "points": q["points"],
                "topics": q["topics"],
                "difficulty": q["difficulty"],
                "type": q["type"],
            }
            if "blank" in q:
                qsum["blank"] = q["blank"]
            if "mono" in q:
                qsum["mono"] = q["mono"]
            questions.append(qsum)

            key = ak.get(q["id"], {})
            if q["type"] in ("single_choice", "multi_select") or (
                q["type"] == "short_answer" and key.get("accepted")
            ):
                auto_gradable.append(q["id"])

    catalog = {
        "schema_version": 1,
        "python": {
            "topics": TOPICS,
            "bubble_note": "On written Data 8 exams, circular bubbles denote single choice and square boxes denote select all that apply.",
            "exams": exams,
            "problems": problems,
            "questions": questions,
            "auto_gradable": auto_gradable,
        },
        "gleam": {
            "topics": [],
            "sources": {},
            "problems": {},
            "questions": [],
            "auto_gradable": [],
            "run_limits": {},
        },
    }

    out_path = BANK_DIR / "catalog.json"
    out_path.write_text(json.dumps(catalog, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
    print(f"Wrote {out_path} ({len(exams)} exams, {len(problems)} problems, {len(questions)} questions)")


if __name__ == "__main__":
    main()
