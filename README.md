# Data 8 (Fall 2026) Exam Practice & Resource Hub

Live site: **https://mrh2818.github.io/data8-exam-practice/**

An interactive practice platform for **UC Berkeley Data 8: Foundations of Data Science (Fall 2026)**, bringing together past exam questions, *Computational and Inferential Thinking* textbook chapters, Fall 2026 discussion worksheets, and live in-browser Python execution with `datascience` table plotting.

## Features

- **Practice & Exam Modes**: 9 question banks (49 problems, 268 questions) covering all 14 Fall 2026 topics across Midterm 1, Midterm 2, Final, and Textbook Practice sets.
- **In-Browser Python + Plotting**: Pyodide Web Worker bundled with `numpy`, a pure-Python `datascience` runtime (`Table`, `Row`, `are.*`, `make_array`, `percentile`, `sample_proportions`, `minimize`), built-in sample CSV datasets, and lazy `matplotlib` rendering for `.hist()`, `.scatter(..., fit_line=True)`, `.plot()`, `.bar()`, and `.barh()`.
- **Textbook & Discussions Hub**: All 18 chapters (73 sections) of *Computational and Inferential Thinking* (`inferentialthinking.com`), all 14 Fall 2026 discussion worksheets, the 17-week FA26 schedule, a searchable Python Reference Sheet, and past exam archives.
- **Interactive Demo & Learning Insights**: Local progress tracking, study guides, walkthroughs, and interactive statistical visualizations (`assets/data8_demo.html`).

## Local Development & Verification

Serve the static site locally:

```bash
python -m http.server 8088
```

Validate the question bank and rebuild the catalog index:

```bash
python tools/verify_bank.py
python tools/build_catalog.py
```

## Deployment

Pushes to `main` automatically run `.github/workflows/deploy.yml`, which executes `python tools/verify_bank.py` and deploys the site to GitHub Pages.
