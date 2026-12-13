#!/usr/bin/env python3
"""Generate crisp Data 8 visual aids (matplotlib PNGs) for exam and textbook questions."""

from pathlib import Path
import numpy as np
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
from matplotlib.patches import Rectangle

OUT_DIR = Path(__file__).resolve().parent.parent / "assets" / "figures"
OUT_DIR.mkdir(parents=True, exist_ok=True)

NAVY = "#003262"
DARK_BLUE = "#314965"
GOLD = "#f0be4a"
CYAN = "#3b7ea1"
CORAL = "#d95f02"
GRAY_BG = "#f0f0f0"
GRID_CLR = "#cbcbcb"


def style_datascience_ax(ax, bg=GRAY_BG):
    ax.set_facecolor(bg)
    ax.grid(True, color=GRID_CLR, linewidth=0.9, zorder=0)
    ax.set_axisbelow(True)
    for spine in ("top", "right"):
        ax.spines[spine].set_visible(False)
    ax.spines["left"].set_color("#888888")
    ax.spines["bottom"].set_color("#888888")
    ax.tick_params(colors="#222222", labelsize=10)


def draw_hist_bars(ax, edges, heights, color=DARK_BLUE, alpha=0.92, label=None, edgecolor="#ffffff"):
    widths = np.diff(edges)
    ax.bar(
        edges[:-1],
        heights,
        width=widths,
        align="edge",
        color=color,
        alpha=alpha,
        edgecolor=edgecolor,
        linewidth=0.9,
        label=label,
        zorder=3,
    )


def save_fig(fig, name, dpi=160):
    out = OUT_DIR / name
    fig.savefig(out, dpi=dpi, bbox_inches="tight", facecolor="#ffffff")
    plt.close(fig)
    print(f"wrote {out.name}")


def gen_sp25_mt():
    # Q1(i): du_bois Income Class vs Pct of income spent on food bar chart
    fig, ax = plt.subplots(figsize=(6.2, 3.6))
    style_datascience_ax(ax)
    classes = ["100-200", "200-300", "300-400", "400-500", "500-750", "750-1000", "1000 and over"]
    vals = [43, 46, 43, 37, 31, 37, 29]
    x = np.arange(len(classes))
    ax.bar(x, vals, width=0.58, color=DARK_BLUE, edgecolor="#ffffff", linewidth=0.8, zorder=3)
    ax.set_xticks(x)
    ax.set_xticklabels(classes, rotation=20, ha="right")
    ax.set_ylim(0, 52)
    ax.set_xlabel("Income Class", fontsize=11, fontweight="bold", color="#222222")
    ax.set_ylabel("Pct of income spent on food", fontsize=11, fontweight="bold", color="#222222")
    save_fig(fig, "sp25-mt-1i.png")

    # Q2(c)(i): imdb Runtime histogram
    fig, ax = plt.subplots(figsize=(6.0, 3.6))
    style_datascience_ax(ax)
    edges = np.arange(80, 191, 10)
    heights = [0.42, 1.52, 2.00, 3.05, 1.02, 0.48, 0.55, 0.40, 0.25, 0.08, 0.08]
    draw_hist_bars(ax, edges, heights)
    ax.set_xticks(np.arange(80, 190, 20))
    ax.set_xlim(75, 195)
    ax.set_ylim(0, 3.4)
    ax.set_xlabel("Runtime (minute)", fontsize=11, fontweight="bold", color="#222222")
    ax.set_ylabel("Percent per minute", fontsize=11, fontweight="bold", color="#222222")
    save_fig(fig, "sp25-mt-2ci.png")

    # Q3(b): survey Languages barh chart
    fig, ax = plt.subplots(figsize=(6.0, 3.8))
    style_datascience_ax(ax)
    langs = [str(i) for i in range(1, 12)]
    counts = [80, 440, 375, 130, 85, 32, 6, 14, 3, 5, 1]
    y = np.arange(len(langs))
    ax.barh(y, counts, height=0.62, color=DARK_BLUE, edgecolor="#ffffff", linewidth=0.7, zorder=3)
    ax.set_yticks(y)
    ax.set_yticklabels(langs)
    ax.invert_yaxis()
    ax.set_xlim(0, 480)
    ax.set_xlabel("count", fontsize=11, fontweight="bold", color="#222222")
    ax.set_ylabel("Languages", fontsize=11, fontweight="bold", color="#222222")
    save_fig(fig, "sp25-mt-3b.png")

    # Q4(d): rose_in_bouquet_prop empirical histogram with triangle caret under peak
    fig, ax = plt.subplots(figsize=(5.6, 3.3))
    style_datascience_ax(ax)
    edges = np.arange(9 + 1)
    heights = [0.4, 2.0, 6.2, 17.5, 29.0, 25.5, 13.5, 4.8, 1.1]
    draw_hist_bars(ax, edges, heights)
    ax.set_xticks(np.arange(1, 9, 2))
    ax.set_xticklabels([])
    ax.set_yticklabels([])
    ax.set_ylim(0, 33)
    ax.plot(4.5, -1.6, marker="^", markersize=11, color=GOLD, markeredgecolor="#b58917", clip_on=False, zorder=5)
    save_fig(fig, "sp25-mt-4d.png")

    # Q5: rides overlaid histogram city=boston vs city=manila
    fig, ax = plt.subplots(figsize=(6.0, 3.6))
    style_datascience_ax(ax)
    edges = np.arange(0, 121, 5)
    boston = np.zeros(len(edges) - 1)
    boston[0:8] = [0.8, 3.1, 4.9, 4.4, 3.1, 2.0, 1.1, 0.5]
    boston[8:12] = [0.25, 0.12, 0.05, 0.02]
    manila = np.zeros(len(edges) - 1)
    manila[0:18] = [0.2, 0.65, 1.55, 2.45, 2.55, 2.30, 2.00, 1.70, 1.45, 1.15, 0.95, 0.78, 0.62, 0.48, 0.36, 0.28, 0.20, 0.14]
    manila[18:22] = [0.08, 0.05, 0.03, 0.02]
    draw_hist_bars(ax, edges, manila, color=DARK_BLUE, alpha=0.80, label="city=manila")
    draw_hist_bars(ax, edges, boston, color=GOLD, alpha=0.72, label="city=boston")
    ax.set_xlim(-2, 122)
    ax.set_ylim(0, 5.4)
    ax.set_xlabel("Time (minute)", fontsize=11, fontweight="bold", color="#222222")
    ax.set_ylabel("Percent per minute", fontsize=11, fontweight="bold", color="#222222")
    ax.legend(frameon=True, facecolor="#ffffff", edgecolor="#dddddd", loc="upper right", fontsize=10)
    save_fig(fig, "sp25-mt-5.png")


def gen_sp25_final():
    # Q1(g): Normal curve centered at 8.9 with inflection points 8.7 and 9.1
    fig, ax = plt.subplots(figsize=(5.8, 3.2))
    style_datascience_ax(ax, bg="#ffffff")
    mu, sd = 8.9, 0.2
    xs = np.linspace(mu - 3.5 * sd, mu + 3.5 * sd, 400)
    ys = (1 / (sd * np.sqrt(2 * np.pi))) * np.exp(-0.5 * ((xs - mu) / sd) ** 2)
    ax.plot(xs, ys, color=DARK_BLUE, linewidth=2.4, zorder=4)
    for xv, lbl in [(8.7, "8.7\n(inflection)"), (8.9, "8.9\n(center)"), (9.1, "9.1\n(inflection)")]:
        yv = (1 / (sd * np.sqrt(2 * np.pi))) * np.exp(-0.5 * ((xv - mu) / sd) ** 2)
        ax.vlines(xv, 0, yv, colors=CYAN if xv != 8.9 else CORAL, linestyles="--", linewidth=1.4, zorder=3)
        ax.scatter([xv], [yv], color=CYAN if xv != 8.9 else CORAL, s=36, zorder=5)
    ax.set_xticks([8.3, 8.5, 8.7, 8.9, 9.1, 9.3, 9.5])
    ax.set_yticks([])
    ax.set_ylim(0, max(ys) * 1.15)
    ax.set_xlabel("TV Show Rating", fontsize=11, fontweight="bold", color="#222222")
    ax.set_title("Normal Distribution (center = 8.9, inflection points = 8.7, 9.1)", fontsize=10.5, color="#222222")
    save_fig(fig, "sp25-final-1g.png")

    # Q4(d): nba_players residual plot showing U-shape + fanning
    rng = np.random.default_rng(42)
    fig, ax = plt.subplots(figsize=(5.8, 3.6))
    style_datascience_ax(ax)
    mins = np.linspace(1.2, 34.5, 95)
    base_curve = 0.025 * (mins - 18) ** 2 - 2.6
    noise_sd = 0.7 + 0.08 * np.maximum(0, mins - 10)
    resids = base_curve + rng.normal(0, noise_sd)
    ax.scatter(mins, resids, s=22, color=DARK_BLUE, alpha=0.82, zorder=4)
    ax.axhline(0, color=CORAL, linewidth=1.6, zorder=3)
    ax.set_xlim(0, 36)
    ax.set_ylim(-6, 15.5)
    ax.set_xlabel("Minutes", fontsize=11, fontweight="bold", color="#222222")
    ax.set_ylabel("Residuals", fontsize=11, fontweight="bold", color="#222222")
    save_fig(fig, "sp25-final-4d.png")

    # Q5(b): books Price uneven-bin histogram
    fig, ax = plt.subplots(figsize=(5.8, 3.5))
    style_datascience_ax(ax)
    edges = np.array([0, 10, 15, 20, 30, 35], dtype=float)
    heights = np.array([0.2, 3.4, 4.9, 2.95, 5.4])
    draw_hist_bars(ax, edges, heights)
    ax.set_xticks(np.arange(0, 36, 5))
    ax.set_xlim(-1, 37)
    ax.set_ylim(0, 6.1)
    ax.set_xlabel("Price (Dollars)", fontsize=11, fontweight="bold", color="#222222")
    ax.set_ylabel("Percent per Dollars", fontsize=11, fontweight="bold", color="#222222")
    save_fig(fig, "sp25-final-5b.png")

    # Q5(d): Paperback Pages vs Weight scatter plot with heavy outlier
    fig, ax = plt.subplots(figsize=(5.8, 3.5))
    style_datascience_ax(ax)
    pages = np.array([110, 110, 290, 320, 335, 352, 368, 400, 448, 448, 465, 528, 605, 162])
    weight = np.array([0.40, 0.61, 0.61, 0.50, 0.69, 0.69, 0.65, 0.68, 0.65, 0.69, 0.89, 1.03, 1.15, 2.31])
    ax.scatter(pages, weight, s=42, color=DARK_BLUE, alpha=0.88, zorder=4)
    ax.annotate("The Four Agreements", xy=(162, 2.31), xytext=(215, 2.18),
                arrowprops=dict(arrowstyle="->", color=CORAL, lw=1.2),
                fontsize=9.5, color="#222222", fontweight="bold")
    ax.set_xlim(70, 640)
    ax.set_ylim(0.2, 2.55)
    ax.set_xlabel("Pages", fontsize=11, fontweight="bold", color="#222222")
    ax.set_ylabel("Weight (Pounds)", fontsize=11, fontweight="bold", color="#222222")
    save_fig(fig, "sp25-final-5d.png")


def gen_su26_mt():
    # Q2(g): Goals uneven histogram across 72 group stage games
    fig, ax = plt.subplots(figsize=(5.8, 3.5))
    style_datascience_ax(ax)
    edges = np.array([0, 1, 3, 5, 9], dtype=float)
    heights = np.array([9.72, 17.36, 16.67, 5.56])
    draw_hist_bars(ax, edges, heights)
    ax.set_xticks([0, 1, 2, 3, 4, 5, 6, 8, 9])
    ax.set_xlim(-0.3, 9.4)
    ax.set_ylim(0, 19.5)
    ax.set_xlabel("Goals", fontsize=11, fontweight="bold", color="#222222")
    ax.set_ylabel("Percent per unit", fontsize=11, fontweight="bold", color="#222222")
    save_fig(fig, "su26-mt-2g.png")


def gen_su26_final():
    # Q2(g): Normal curve centered at 80 with inflection points 74 and 86
    fig, ax = plt.subplots(figsize=(5.8, 3.2))
    style_datascience_ax(ax, bg="#ffffff")
    mu, sd = 80, 6
    xs = np.linspace(mu - 3.5 * sd, mu + 3.5 * sd, 400)
    ys = (1 / (sd * np.sqrt(2 * np.pi))) * np.exp(-0.5 * ((xs - mu) / sd) ** 2)
    ax.plot(xs, ys, color=DARK_BLUE, linewidth=2.4, zorder=4)
    for xv, clr in [(74, CYAN), (80, CORAL), (86, CYAN)]:
        yv = (1 / (sd * np.sqrt(2 * np.pi))) * np.exp(-0.5 * ((xv - mu) / sd) ** 2)
        ax.vlines(xv, 0, yv, colors=clr, linestyles="--", linewidth=1.4, zorder=3)
        ax.scatter([xv], [yv], color=clr, s=36, zorder=5)
    ax.set_xticks([62, 68, 74, 80, 86, 92, 98])
    ax.set_yticks([])
    ax.set_ylim(0, max(ys) * 1.15)
    ax.set_xlabel("Exam Score", fontsize=11, fontweight="bold", color="#222222")
    ax.set_title("Normal Curve (center = 80, inflection points = 74, 86)", fontsize=10.5, color="#222222")
    save_fig(fig, "su26-final-2g.png")

    # Q4(c): Simulated test statistics histogram with observed = -4
    fig, ax = plt.subplots(figsize=(5.8, 3.5))
    style_datascience_ax(ax)
    edges = np.array([-5.9, -4.7, -3.5, -2.3, -1.1, 0.1, 1.3, 2.5, 3.7, 4.9, 6.1])
    heights = np.array([0.6, 1.3, 4.6, 9.5, 14.7, 18.7, 15.2, 8.2, 5.2, 1.3])
    # normalize so area == 100
    heights = heights * (100.0 / np.sum(heights * np.diff(edges)))
    draw_hist_bars(ax, edges, heights)
    ax.scatter([-4.0], [0.25], color="#d62728", s=75, zorder=6, label="Observed test statistic (-4)")
    ax.set_xticks([-6, -4, -2, 0, 2, 4, 6])
    ax.set_xlim(-6.5, 6.5)
    ax.set_ylim(0, 17.5)
    ax.set_xlabel("Simulated Test Statistics", fontsize=11, fontweight="bold", color="#222222")
    ax.set_ylabel("Percent per unit", fontsize=11, fontweight="bold", color="#222222")
    ax.legend(frameon=True, facecolor="#ffffff", edgecolor="#dddddd", loc="upper left", fontsize=9.5)
    save_fig(fig, "su26-final-4c.png")

    # Q5(a): penguins Species barh chart
    fig, ax = plt.subplots(figsize=(5.8, 2.9))
    style_datascience_ax(ax)
    species = ["Adelie", "Gentoo", "Chinstrap"]
    counts = [146, 119, 68]
    y = np.arange(len(species))
    ax.barh(y, counts, height=0.55, color=DARK_BLUE, edgecolor="#ffffff", linewidth=0.8, zorder=3)
    ax.set_yticks(y)
    ax.set_yticklabels(species)
    ax.invert_yaxis()
    ax.set_xlim(0, 165)
    ax.set_xlabel("count", fontsize=11, fontweight="bold", color="#222222")
    ax.set_ylabel("Species", fontsize=11, fontweight="bold", color="#222222")
    save_fig(fig, "su26-final-5a.png")

    # Q5(b): Adelie Bill Depth uneven-bin density histogram
    fig, ax = plt.subplots(figsize=(5.8, 3.4))
    style_datascience_ax(ax)
    edges = np.array([15, 17, 19, 20, 24], dtype=float)
    heights = np.array([5.1, 30.8, 15.4, 3.2])
    heights = heights * (100.0 / np.sum(heights * np.diff(edges)))
    draw_hist_bars(ax, edges, heights)
    ax.set_xticks([16, 18, 20, 22, 24])
    ax.set_xlim(14.5, 24.5)
    ax.set_ylim(0, 34)
    ax.set_xlabel("Bill Depth (millimeter)", fontsize=11, fontweight="bold", color="#222222")
    ax.set_ylabel("Percent per millimeter", fontsize=11, fontweight="bold", color="#222222")
    save_fig(fig, "su26-final-5b.png")

    # Q5(d): Palmer Penguins grouped scatter plot
    rng = np.random.default_rng(7)
    fig, ax = plt.subplots(figsize=(6.0, 3.7))
    style_datascience_ax(ax)
    ad_x = rng.normal(38.8, 2.6, 55)
    ad_y = 1.6 * (ad_x - 38.8) + rng.normal(190, 5.2, 55)
    ch_x = rng.normal(48.8, 3.0, 35)
    ch_y = 1.5 * (ch_x - 48.8) + rng.normal(196, 5.5, 35)
    ge_x = rng.normal(47.5, 2.8, 48)
    ge_y = 1.8 * (ge_x - 47.5) + rng.normal(217, 4.8, 48)
    ax.scatter(ad_x, ad_y, s=28, color=DARK_BLUE, alpha=0.85, label="Species=Adelie", zorder=4)
    ax.scatter(ch_x, ch_y, s=28, color=CYAN, alpha=0.85, label="Species=Chinstrap", zorder=4)
    ax.scatter(ge_x, ge_y, s=28, color=GOLD, edgecolor="#946f0f", linewidth=0.5, alpha=0.9, label="Species=Gentoo", zorder=4)
    ax.set_xlim(31, 60)
    ax.set_ylim(170, 234)
    ax.set_xlabel("Bill Length", fontsize=11, fontweight="bold", color="#222222")
    ax.set_ylabel("Flipper Length", fontsize=11, fontweight="bold", color="#222222")
    ax.legend(frameon=True, facecolor="#ffffff", edgecolor="#dddddd", loc="lower right", fontsize=9.5)
    save_fig(fig, "su26-final-5d.png")


def gen_existing_2025_2026():
    # su25-mt Q1(f): RetailPrice histogram
    fig, ax = plt.subplots(figsize=(5.8, 3.4))
    style_datascience_ax(ax)
    edges = np.array([0, 2, 4, 8], dtype=float)
    heights = np.array([29.0, 18.0, 1.5])
    draw_hist_bars(ax, edges, heights)
    ax.set_xticks([0, 2, 4, 6, 8])
    ax.set_xlim(-0.3, 8.4)
    ax.set_ylim(0, 33)
    ax.set_xlabel("RetailPrice (Dollars per gram)", fontsize=11, fontweight="bold", color="#222222")
    ax.set_ylabel("Percent per Dollars per gram", fontsize=11, fontweight="bold", color="#222222")
    save_fig(fig, "su25-mt-1f.png")

    # su25-mt Q4(d): Simulated test statistics |diff| with observed 0.29
    fig, ax = plt.subplots(figsize=(5.8, 3.4))
    style_datascience_ax(ax)
    edges = np.arange(0, 0.41, 0.05)
    heights = np.array([750, 560, 360, 190, 95, 30, 10, 5])
    heights = heights * (100.0 / np.sum(heights * np.diff(edges)))
    draw_hist_bars(ax, edges, heights)
    ax.scatter([0.29], [20], color="#d62728", s=75, zorder=6, label="Observed stat = 0.29")
    ax.set_xlim(-0.02, 0.42)
    ax.set_ylim(0, 820)
    ax.set_xlabel("Simulated |Mean Difference|", fontsize=11, fontweight="bold", color="#222222")
    ax.set_ylabel("Percent per unit", fontsize=11, fontweight="bold", color="#222222")
    ax.legend(frameon=True, facecolor="#ffffff", edgecolor="#dddddd", loc="upper right", fontsize=9.5)
    save_fig(fig, "su25-mt-4d.png")

    # fa25-mt Q3(c): Homelessness per 10,000 density histogram
    fig, ax = plt.subplots(figsize=(5.8, 3.4))
    style_datascience_ax(ax)
    edges = np.array([0, 20, 60, 100], dtype=float)
    heights = np.array([3.7, 0.5, 0.15])
    draw_hist_bars(ax, edges, heights)
    ax.set_xticks([0, 20, 40, 60, 80, 100])
    ax.set_xlim(-3, 103)
    ax.set_ylim(0, 4.2)
    ax.set_xlabel("Homeless per 10,000 residents", fontsize=11, fontweight="bold", color="#222222")
    ax.set_ylabel("Percent per unit", fontsize=11, fontweight="bold", color="#222222")
    save_fig(fig, "fa25-mt-3c.png")

    # fa25-final Q2: 2x3 panel (Plots A, B, C top row; Residuals 1, 2, 3 bottom row)
    rng = np.random.default_rng(19)
    fig, axes = plt.subplots(2, 3, figsize=(9.2, 5.2))
    x = np.linspace(-10, 10, 45)
    # Plot A: parabola
    ya = x ** 2 + rng.normal(0, 6, len(x))
    # Plot B: negative linear
    yb = -3.2 * x + 15 + rng.normal(0, 5.5, len(x))
    # Plot C: upward linear + wave
    yc = 3.0 * x + 12 * np.sin(0.65 * x) + rng.normal(0, 2.5, len(x))
    # Residual 1: U-shape around 0
    r1 = 0.85 * (x ** 2 - 33) + rng.normal(0, 3.5, len(x))
    # Residual 2: random cloud around 0
    r2 = rng.normal(0, 5.2, len(x))
    # Residual 3: wave around -15
    r3 = -15 + 7.5 * np.sin(0.65 * x) + rng.normal(0, 1.8, len(x))

    specs = [
        (axes[0, 0], x, ya, "Scatter Plot A", "y", False),
        (axes[0, 1], x, yb, "Scatter Plot B", "y", False),
        (axes[0, 2], x, yc, "Scatter Plot C", "y", False),
        (axes[1, 0], x, r1, "Residual Plot 1", "Residuals", True),
        (axes[1, 1], x, r2, "Residual Plot 2", "Residuals", True),
        (axes[1, 2], x, r3, "Residual Plot 3", "Residuals", True),
    ]
    for ax, px, py, title, ylab, zero_line in specs:
        style_datascience_ax(ax)
        ax.scatter(px, py, s=16, color=DARK_BLUE, alpha=0.85, zorder=4)
        if zero_line:
            ax.axhline(0, color=CORAL, linewidth=1.2, zorder=3)
        ax.set_title(title, fontsize=10, fontweight="bold", color="#222222")
        ax.set_xlabel("x", fontsize=9)
        ax.set_ylabel(ylab, fontsize=9)
    axes[1, 2].set_ylim(-28, 6)
    fig.tight_layout(pad=1.2)
    save_fig(fig, "fa25-final-2.png")

    # sp26-mt Q1: Project vs Final average barh chart by Enrolled week
    fig, ax = plt.subplots(figsize=(5.8, 3.3))
    style_datascience_ax(ax)
    weeks = ["Week 1", "Week 2", "Week 3", "Week 4"]
    proj = [90, 80, 70, 60]
    fin = [70, 70, 70, 70]
    y = np.arange(len(weeks))
    h = 0.34
    ax.barh(y - h / 2, proj, height=h, color=DARK_BLUE, label="Project", zorder=3)
    ax.barh(y + h / 2, fin, height=h, color=GOLD, label="Final", zorder=3)
    ax.set_yticks(y)
    ax.set_yticklabels(weeks)
    ax.invert_yaxis()
    ax.set_xlim(0, 102)
    ax.set_xlabel("Average Score", fontsize=11, fontweight="bold", color="#222222")
    ax.set_ylabel("Enrolled", fontsize=11, fontweight="bold", color="#222222")
    ax.legend(frameon=True, facecolor="#ffffff", edgecolor="#dddddd", loc="lower right", fontsize=9.5)
    save_fig(fig, "sp26-mt-1.png")

    # sp26-mt Q4: Two histograms for Berkeley 5k
    fig, (ax1, ax2) = plt.subplots(1, 2, figsize=(9.0, 3.5))
    style_datascience_ax(ax1)
    e1 = np.array([20, 22, 24, 26, 28, 30, 32, 34, 36, 38, 40, 50], dtype=float)
    h1 = np.array([1, 2, 2, 7, 6, 8, 6, 4, 5, 4, 1], dtype=float)
    draw_hist_bars(ax1, e1, h1)
    ax1.set_xticks([20, 24, 28, 32, 36, 40, 44, 50])
    ax1.set_ylim(0, 9.5)
    ax1.set_title("All 200 Runners", fontsize=10.5, fontweight="bold", color="#222222")
    ax1.set_xlabel("Times (min)", fontsize=10, fontweight="bold")
    ax1.set_ylabel("Percent per min", fontsize=10, fontweight="bold")

    style_datascience_ax(ax2)
    e2 = np.array([40, 42, 46, 48, 50], dtype=float)
    h2 = np.array([5, 15, 10, 5], dtype=float)
    draw_hist_bars(ax2, e2, h2)
    ax2.set_xticks([40, 42, 44, 46, 48, 50])
    ax2.set_ylim(0, 17.5)
    ax2.set_title("Runners with Times >= 40", fontsize=10.5, fontweight="bold", color="#222222")
    ax2.set_xlabel("Times (min)", fontsize=10, fontweight="bold")
    ax2.set_ylabel("Percent per min", fontsize=10, fontweight="bold")
    fig.tight_layout(pad=1.4)
    save_fig(fig, "sp26-mt-4.png")

    # sp26-mt Q5(a): Poland 1950-2020 scatter plot colored by year
    fig, ax = plt.subplots(figsize=(5.8, 3.5))
    style_datascience_ax(ax)
    years = np.linspace(1950, 2020, 36)
    mort = 175 * np.exp(-0.052 * (years - 1950))
    fert = 3.6 - 2.2 * ((years - 1950) / 70.0) ** 0.78 + 0.12 * np.sin(0.25 * (years - 1950))
    sc = ax.scatter(mort, fert, c=years, cmap="viridis", s=38, edgecolor="#ffffff", linewidth=0.5, zorder=4)
    cbar = fig.colorbar(sc, ax=ax, pad=0.02)
    cbar.set_label("Year", fontsize=10)
    ax.set_xlim(-5, 190)
    ax.set_ylim(1.0, 4.0)
    ax.set_xlabel("Child deaths per 1000 born", fontsize=10.5, fontweight="bold", color="#222222")
    ax.set_ylabel("Children per woman", fontsize=10.5, fontweight="bold", color="#222222")
    ax.set_title("Poland (1950-2020)", fontsize=10.5, fontweight="bold", color="#222222")
    save_fig(fig, "sp26-mt-5a.png")

    # tb1-4a: Top-grossing movies Age density histogram
    fig, ax = plt.subplots(figsize=(5.8, 3.4))
    style_datascience_ax(ax)
    edges = np.array([0, 10, 20, 40, 80], dtype=float)
    heights = np.array([1.8, 2.2, 1.5, 0.75])
    draw_hist_bars(ax, edges, heights)
    ax.set_xticks([0, 10, 20, 40, 60, 80])
    ax.set_xlim(-2, 83)
    ax.set_ylim(0, 2.6)
    ax.set_xlabel("Age (years since release)", fontsize=11, fontweight="bold", color="#222222")
    ax.set_ylabel("Percent per year", fontsize=11, fontweight="bold", color="#222222")
    save_fig(fig, "tb1-4a.png")


if __name__ == "__main__":
    gen_sp25_mt()
    gen_sp25_final()
    gen_su26_mt()
    gen_su26_final()
    gen_existing_2025_2026()
    print(f"All figures generated in {OUT_DIR}")
