// Browser Python + Data 8 (`numpy` & `datascience`) runner.
//
// Runs student code with Pyodide inside a dedicated Web Worker, so the page stays responsive while Python runs.
//   - The worker is created from a Blob URL, which works over http(s) and file://.
//   - Loads Pyodide v0.26.4 + numpy from jsDelivr on first Run Code click (cached by the browser afterwards).
//   - Provides a built-in pure-Python `datascience` module (Table, make_array, are, percentile,
//     sample_proportions, minimize) matching UC Berkeley Data 8 semantics.
(function () {
  'use strict';

  const PYODIDE_VERSION = '0.26.4';
  const config = {
    indexURL: `https://cdn.jsdelivr.net/pyodide/v${PYODIDE_VERSION}/full/`,
    LOAD_TIMEOUT_MS: 90000, // downloading + starting Python & numpy
    RUN_TIMEOUT_MS: 8000,   // one run of student code, and separately each test case
    OUTPUT_LIMIT: 20000,    // characters of console output kept per run
    CASE_OUTPUT_LIMIT: 5000, // characters of output kept per test example
  };

  const HARNESS = String.raw`
import sys, traceback, linecache, doctest, json, types, math, ast, io, base64
import numpy as np

def _ensure_plt():
    import matplotlib
    matplotlib.use('Agg')
    import matplotlib.pyplot as plt
    try:
        plt.style.use('fivethirtyeight')
    except Exception:
        pass
    plt.show = lambda *a, **kw: None
    return plt

# ── Built-in 'datascience' shim for UC Berkeley Data 8 ─────────────────────────────────────────────
def make_array(*elements):
    if len(elements) == 1 and isinstance(elements[0], (list, tuple, np.ndarray)) and not isinstance(elements[0], (str, bytes)):
        return np.array(elements[0])
    return np.array(elements)

def percentile(p, arr=None):
    if arr is None:
        raise TypeError("percentile(p, arr) requires two arguments")
    s = np.sort(np.asarray(arr))
    if len(s) == 0:
        raise ValueError("percentile() cannot be computed on an empty array")
    if isinstance(p, (list, tuple, np.ndarray)):
        return np.array([percentile(float(pi), s) for pi in p])
    if p <= 0:
        return s[0]
    if p >= 100:
        return s[-1]
    idx = max(0, min(len(s) - 1, math.ceil((p / 100.0) * len(s)) - 1))
    return s[idx]

def sample_proportions(sample_size, probabilities):
    probs = np.asarray(probabilities, dtype=float)
    probs = probs / np.sum(probs)
    counts = np.random.multinomial(int(sample_size), probs)
    return counts / float(sample_size)

def minimize(f, start=None, smooth=False, log=None, array=False, **vargs):
    import inspect
    if start is None:
        sig = inspect.signature(f)
        n_params = len([p for p in sig.parameters.values() if p.default is inspect.Parameter.empty])
        start = [0.0] * max(1, n_params)
    elif isinstance(start, (int, float)):
        start = [float(start)]
    else:
        start = [float(x) for x in start]

    def eval_fn(x):
        if array:
            return float(f(np.array(x)))
        if len(x) == 1:
            return float(f(x[0]))
        return float(f(*x))

    # Coordinate + pattern search (robust without scipy)
    x = list(start)
    best = eval_fn(x)
    step = 1.0
    for _ in range(18):
        improved = True
        while improved:
            improved = False
            for i in range(len(x)):
                for d in (step, -step):
                    cand = list(x)
                    cand[i] += d
                    val = eval_fn(cand)
                    if val < best - 1e-12:
                        x, best, improved = cand, val, True
                        break
        step *= 0.4
    if array:
        return np.array(x)
    return x[0] if len(x) == 1 else np.array(x)

class _ArePredicates:
    @staticmethod
    def equal_to(y):
        return lambda x: x == y
    @staticmethod
    def above(y):
        return lambda x: x > y
    @staticmethod
    def above_or_equal_to(y):
        return lambda x: x >= y
    @staticmethod
    def below(y):
        return lambda x: x < y
    @staticmethod
    def below_or_equal_to(y):
        return lambda x: x <= y
    @staticmethod
    def between(y, z):
        return lambda x: y <= x < z
    @staticmethod
    def between_or_equal_to(y, z):
        return lambda x: y <= x <= z
    @staticmethod
    def strictly_between(y, z):
        return lambda x: y < x < z
    @staticmethod
    def contained_in(superstring_or_container):
        return lambda x: x in superstring_or_container
    @staticmethod
    def containing(substring_or_element):
        return lambda x: substring_or_element in x
    @staticmethod
    def not_equal_to(y):
        return lambda x: x != y
    @staticmethod
    def not_above(y):
        return lambda x: not (x > y)
    @staticmethod
    def not_above_or_equal_to(y):
        return lambda x: not (x >= y)
    @staticmethod
    def not_below(y):
        return lambda x: not (x < y)
    @staticmethod
    def not_below_or_equal_to(y):
        return lambda x: not (x <= y)
    @staticmethod
    def not_between(y, z):
        return lambda x: not (y <= x < z)
    @staticmethod
    def not_between_or_equal_to(y, z):
        return lambda x: not (y <= x <= z)
    @staticmethod
    def not_strictly_between(y, z):
        return lambda x: not (y < x < z)
    @staticmethod
    def not_contained_in(s):
        return lambda x: x not in s
    @staticmethod
    def not_containing(s):
        return lambda x: s not in x

are = _ArePredicates()

class Row(tuple):
    def __new__(cls, labels, values):
        inst = super().__new__(cls, values)
        inst._labels = list(labels)
        return inst
    def item(self, index_or_label):
        if isinstance(index_or_label, str):
            return self[self._labels.index(index_or_label)]
        return self[index_or_label]
    def __repr__(self):
        parts = [f"{k}={v!r}" for k, v in zip(self._labels, self)]
        return f"Row({', '.join(parts)})"

def _to_val(v):
    if isinstance(v, np.generic):
        return v.item()
    return v

def _col_name_suffix(fn):
    if fn is None:
        return 'count'
    name = getattr(fn, '__name__', str(fn))
    if name == '<lambda>':
        return 'func'
    return name

class Table:
    def __init__(self, labels=None):
        self._labels = list(labels) if labels else []
        self._columns = {lbl: np.array([]) for lbl in self._labels}

    @property
    def labels(self):
        return tuple(self._labels)

    @property
    def num_columns(self):
        return len(self._labels)

    @property
    def num_rows(self):
        if not self._labels:
            return 0
        return len(self._columns[self._labels[0]])

    @property
    def rows(self):
        return tuple(self.row(i) for i in range(self.num_rows))

    def row(self, index):
        return Row(self._labels, [_to_val(self._columns[lbl][index]) for lbl in self._labels])

    def _resolve_label(self, col_or_idx):
        if isinstance(col_or_idx, (int, np.integer)):
            return self._labels[int(col_or_idx)]
        if col_or_idx not in self._columns:
            raise ValueError(f"Column {col_or_idx!r} not in table labels {self.labels}")
        return col_or_idx

    def column(self, index_or_label):
        lbl = self._resolve_label(index_or_label)
        return self._columns[lbl]

    def copy(self):
        t = Table()
        t._labels = list(self._labels)
        t._columns = {k: np.array(v, copy=True) for k, v in self._columns.items()}
        return t

    def with_column(self, label, values):
        t = self.copy()
        arr = np.asarray(values)
        if arr.ndim == 0:
            n = max(1, self.num_rows)
            arr = np.array([arr.item()] * n)
        if t._labels and len(arr) != t.num_rows:
            if t.num_rows == 0:
                pass
            else:
                raise ValueError(f"Column length {len(arr)} does not match table num_rows {t.num_rows}")
        if label not in t._columns:
            t._labels.append(label)
        t._columns[label] = arr
        return t

    def with_columns(self, *labels_and_values):
        if len(labels_and_values) == 1 and isinstance(labels_and_values[0], dict):
            t = self.copy()
            for k, v in labels_and_values[0].items():
                t = t.with_column(k, v)
            return t
        if len(labels_and_values) % 2 != 0:
            raise ValueError("with_columns requires alternating label, values pairs")
        t = self.copy()
        for i in range(0, len(labels_and_values), 2):
            t = t.with_column(labels_and_values[i], labels_and_values[i + 1])
        return t

    def append_column(self, label, values):
        arr = np.asarray(values)
        if self._labels and len(arr) != self.num_rows:
            raise ValueError(f"Column length {len(arr)} does not match num_rows {self.num_rows}")
        if label not in self._columns:
            self._labels.append(label)
        self._columns[label] = arr
        return self

    def select(self, *column_or_columns):
        if len(column_or_columns) == 1 and isinstance(column_or_columns[0], (list, tuple)):
            cols = list(column_or_columns[0])
        else:
            cols = list(column_or_columns)
        t = Table()
        for c in cols:
            lbl = self._resolve_label(c)
            t = t.with_column(lbl, np.array(self._columns[lbl], copy=True))
        return t

    def drop(self, *column_or_columns):
        if len(column_or_columns) == 1 and isinstance(column_or_columns[0], (list, tuple)):
            drop_set = {self._resolve_label(c) for c in column_or_columns[0]}
        else:
            drop_set = {self._resolve_label(c) for c in column_or_columns}
        keep = [lbl for lbl in self._labels if lbl not in drop_set]
        return self.select(*keep)

    def relabeled(self, label, new_label):
        if isinstance(label, (list, tuple)) and isinstance(new_label, (list, tuple)):
            t = self.copy()
            for old, new in zip(label, new_label):
                t = t.relabeled(old, new)
            return t
        old = self._resolve_label(label)
        t = Table()
        for lbl in self._labels:
            nl = new_label if lbl == old else lbl
            t = t.with_column(nl, np.array(self._columns[lbl], copy=True))
        return t

    def take(self, row_indices_or_slice):
        if isinstance(row_indices_or_slice, (int, np.integer)):
            indices = [int(row_indices_or_slice)]
        elif isinstance(row_indices_or_slice, slice):
            indices = list(range(*row_indices_or_slice.indices(self.num_rows)))
        else:
            indices = [int(i) for i in row_indices_or_slice]
        t = Table()
        for lbl in self._labels:
            t = t.with_column(lbl, self._columns[lbl][indices])
        return t

    def exclude(self, row_indices_or_slice):
        if isinstance(row_indices_or_slice, (int, np.integer)):
            excl = {int(row_indices_or_slice)}
        elif isinstance(row_indices_or_slice, slice):
            excl = set(range(*row_indices_or_slice.indices(self.num_rows)))
        else:
            excl = {int(i) for i in row_indices_or_slice}
        keep = [i for i in range(self.num_rows) if i not in excl]
        return self.take(keep)

    def where(self, column_or_label, value_or_predicate=None, other=None):
        if value_or_predicate is None and isinstance(column_or_label, (list, tuple, np.ndarray)):
            mask = [bool(x) for x in column_or_label]
            return self.take([i for i, m in enumerate(mask) if m])
        lbl = self._resolve_label(column_or_label)
        col = self._columns[lbl]
        if callable(value_or_predicate):
            pred = value_or_predicate
        else:
            pred = are.equal_to(value_or_predicate)
        indices = [i for i in range(self.num_rows) if pred(_to_val(col[i]))]
        return self.take(indices)

    def sort(self, column_or_label, descending=False, distinct=False):
        lbl = self._resolve_label(column_or_label)
        col = [_to_val(v) for v in self._columns[lbl]]
        indices = sorted(range(self.num_rows), key=lambda i: col[i], reverse=bool(descending))
        if distinct:
            seen = set()
            uniq = []
            for i in indices:
                v = col[i]
                if v not in seen:
                    seen.add(v)
                    uniq.append(i)
            indices = uniq
        return self.take(indices)

    def apply(self, fn, *column_or_columns):
        if not column_or_columns:
            return np.array([fn(self.row(i)) for i in range(self.num_rows)])
        cols = [self._columns[self._resolve_label(c)] for c in column_or_columns]
        return np.array([fn(*[_to_val(c[i]) for c in cols]) for i in range(self.num_rows)])

    def group(self, column_or_columns, collect=None):
        if isinstance(column_or_columns, (list, tuple)):
            keys = [self._resolve_label(c) for c in column_or_columns]
        else:
            keys = [self._resolve_label(column_or_columns)]
        groups = {}
        order = []
        for i in range(self.num_rows):
            k = tuple(_to_val(self._columns[g][i]) for g in keys)
            if k not in groups:
                groups[k] = []
                order.append(k)
            groups[k].append(i)
        order.sort()
        t = Table()
        for idx, g in enumerate(keys):
            t = t.with_column(g, [k[idx] for k in order])
        if collect is None:
            t = t.with_column('count', [len(groups[k]) for k in order])
        else:
            suffix = _col_name_suffix(collect)
            for lbl in self._labels:
                if lbl in keys:
                    continue
                vals = []
                for k in order:
                    col_vals = self._columns[lbl][groups[k]]
                    try:
                        vals.append(collect(col_vals))
                    except Exception:
                        vals.append(np.nan)
                t = t.with_column(f"{lbl} {suffix}", vals)
        return t

    def pivot(self, columns, rows, values=None, collect=None):
        col_lbl = self._resolve_label(columns)
        if isinstance(rows, (list, tuple)):
            row_lbl = self._resolve_label(rows[0])
        else:
            row_lbl = self._resolve_label(rows)
        val_lbl = self._resolve_label(values) if values is not None else None
        col_cats = sorted({_to_val(v) for v in self._columns[col_lbl]})
        row_cats = sorted({_to_val(v) for v in self._columns[row_lbl]})
        buckets = {(r, c): [] for r in row_cats for c in col_cats}
        for i in range(self.num_rows):
            r = _to_val(self._columns[row_lbl][i])
            c = _to_val(self._columns[col_lbl][i])
            v = _to_val(self._columns[val_lbl][i]) if val_lbl is not None else 1
            buckets[(r, c)].append(v)
        t = Table().with_column(row_lbl, row_cats)
        for c in col_cats:
            out = []
            for r in row_cats:
                b = buckets[(r, c)]
                if val_lbl is None:
                    out.append(len(b))
                elif collect is not None:
                    out.append(collect(np.array(b)) if b else 0)
                else:
                    out.append(b[0] if b else '')
            t = t.with_column(str(c), out)
        return t

    def join(self, column_label, other, other_label=None):
        left_lbl = self._resolve_label(column_label)
        right_lbl = other._resolve_label(other_label if other_label is not None else left_lbl)
        right_map = {}
        for j in range(other.num_rows):
            k = _to_val(other._columns[right_lbl][j])
            right_map.setdefault(k, []).append(j)
        pairs = []
        for i in range(self.num_rows):
            k = _to_val(self._columns[left_lbl][i])
            for j in right_map.get(k, []):
                pairs.append((i, j))
        t = Table()
        t = t.with_column(left_lbl, [_to_val(self._columns[left_lbl][i]) for i, _ in pairs])
        for lbl in self._labels:
            if lbl == left_lbl:
                continue
            t = t.with_column(lbl, [_to_val(self._columns[lbl][i]) for i, _ in pairs])
        for lbl in other._labels:
            if lbl == right_lbl:
                continue
            out_lbl = lbl if lbl not in t._columns else f"{lbl}_2"
            t = t.with_column(out_lbl, [_to_val(other._columns[lbl][j]) for _, j in pairs])
        return t

    def sample(self, k=None, with_replacement=True, weights=None):
        n = self.num_rows if k is None else int(k)
        p = None if weights is None else np.asarray(weights, dtype=float) / np.sum(weights)
        idx = np.random.choice(self.num_rows, size=n, replace=bool(with_replacement), p=p)
        return self.take(idx)

    def append(self, row_or_table):
        if isinstance(row_or_table, Table):
            if self.num_columns == 0:
                self._labels = list(row_or_table._labels)
                self._columns = {k: np.array(v, copy=True) for k, v in row_or_table._columns.items()}
                return self
            for lbl in self._labels:
                self._columns[lbl] = np.concatenate([self._columns[lbl], row_or_table._columns[lbl]])
            return self
        vals = list(row_or_table)
        if len(vals) != len(self._labels):
            raise ValueError(f"Expected {len(self._labels)} values, got {len(vals)}")
        for lbl, v in zip(self._labels, vals):
            self._columns[lbl] = np.append(self._columns[lbl], v)
        return self

    def stats(self, ops=(min, max, np.median, np.mean, sum)):
        t = Table().with_column('statistic', [getattr(op, '__name__', str(op)) for op in ops])
        for lbl in self._labels:
            col = self._columns[lbl]
            res = []
            for op in ops:
                try:
                    res.append(op(col))
                except Exception:
                    res.append('')
            t = t.with_column(lbl, res)
        return t

    def bins(self, *labels, bins=10, density=True):
        lbl = self._resolve_label(labels[0] if labels else 0)
        counts, edges = np.histogram(self._columns[lbl], bins=bins)
        widths = np.diff(edges)
        total = np.sum(counts) or 1
        col_name = f"{lbl} density" if density else f"{lbl} count"
        vals = (counts / total / widths) * 100 if density else counts
        return Table().with_columns('bin', edges[:-1], col_name, vals)

    def _numeric_cols(self, exclude=()):
        excl = set(exclude)
        out = []
        for lbl in self._labels:
            if lbl in excl:
                continue
            arr = self._columns[lbl]
            if arr.dtype.kind in ('i', 'u', 'f', 'b'):
                out.append(lbl)
        return out

    def hist(self, *columns, bins=None, unit=None, overlay=True, group=None, density=True, **kwargs):
        plt = _ensure_plt()
        cols = list(columns) if columns else self._numeric_cols(exclude=(group,) if group else ())
        if not cols:
            cols = [self._labels[0]]
        cols = [self._resolve_label(c) for c in cols]
        unit_label = unit if unit else 'unit'
        if group is not None:
            g_lbl = self._resolve_label(group)
            col = cols[0]
            cats = sorted({_to_val(v) for v in self._columns[g_lbl]})
            all_vals = np.asarray(self._columns[col], dtype=float)
            bin_edges = np.histogram_bin_edges(all_vals, bins=bins if bins is not None else 10)
            fig, ax = plt.subplots(figsize=(6.4, 4.0))
            for cat in cats:
                sub = np.asarray([_to_val(self._columns[col][i]) for i in range(self.num_rows) if _to_val(self._columns[g_lbl][i]) == cat], dtype=float)
                if len(sub) == 0:
                    continue
                counts, edges = np.histogram(sub, bins=bin_edges)
                widths = np.diff(edges)
                heights = (counts / len(sub) / widths) * 100.0 if density else counts
                ax.bar(edges[:-1], heights, width=widths, align='edge', alpha=0.55, edgecolor='white', label=str(cat))
            ax.set_xlabel(f"{col} ({unit})" if unit else col)
            ax.set_ylabel(f"Percent per {unit_label}" if density else "Count")
            ax.legend()
            fig.tight_layout()
            return
        if overlay or len(cols) == 1:
            fig, ax = plt.subplots(figsize=(6.4, 4.0))
            for col in cols:
                vals = np.asarray(self._columns[col], dtype=float)
                counts, edges = np.histogram(vals, bins=bins if bins is not None else 10)
                widths = np.diff(edges)
                heights = (counts / max(1, len(vals)) / widths) * 100.0 if density else counts
                ax.bar(edges[:-1], heights, width=widths, align='edge', alpha=0.65 if len(cols) > 1 else 0.85, edgecolor='white', label=col)
            ax.set_xlabel(f"{cols[0]} ({unit})" if unit and len(cols) == 1 else (", ".join(cols) if len(cols) > 1 else cols[0]))
            ax.set_ylabel(f"Percent per {unit_label}" if density else "Count")
            if len(cols) > 1:
                ax.legend()
            fig.tight_layout()
        else:
            for col in cols:
                self.hist(col, bins=bins, unit=unit, overlay=True, density=density)

    def scatter(self, x_column, y_column=None, overlay=True, fit_line=False, group=None, **kwargs):
        plt = _ensure_plt()
        x_lbl = self._resolve_label(x_column)
        y_cols = [self._resolve_label(y_column)] if y_column is not None else self._numeric_cols(exclude=(x_lbl, group) if group else (x_lbl,))
        if group is not None:
            g_lbl = self._resolve_label(group)
            y_lbl = y_cols[0]
            cats = sorted({_to_val(v) for v in self._columns[g_lbl]})
            fig, ax = plt.subplots(figsize=(6.4, 4.0))
            for cat in cats:
                idx = [i for i in range(self.num_rows) if _to_val(self._columns[g_lbl][i]) == cat]
                ax.scatter(self._columns[x_lbl][idx], self._columns[y_lbl][idx], s=36, alpha=0.8, label=str(cat))
            ax.set_xlabel(x_lbl)
            ax.set_ylabel(y_lbl)
            ax.legend()
            fig.tight_layout()
            return
        fig, ax = plt.subplots(figsize=(6.4, 4.0))
        x_vals = np.asarray(self._columns[x_lbl], dtype=float)
        for y_lbl in y_cols:
            y_vals = np.asarray(self._columns[y_lbl], dtype=float)
            ax.scatter(x_vals, y_vals, s=36, alpha=0.8, label=y_lbl)
            if fit_line and len(x_vals) > 1 and np.std(x_vals) > 0 and np.std(y_vals) > 0:
                zx = (x_vals - np.mean(x_vals)) / np.std(x_vals)
                zy = (y_vals - np.mean(y_vals)) / np.std(y_vals)
                r = np.mean(zx * zy)
                m = r * np.std(y_vals) / np.std(x_vals)
                b = np.mean(y_vals) - m * np.mean(x_vals)
                xs = np.array([np.min(x_vals), np.max(x_vals)])
                ax.plot(xs, m * xs + b, linewidth=2, label=f"{y_lbl} fit")
        ax.set_xlabel(x_lbl)
        if len(y_cols) == 1:
            ax.set_ylabel(y_cols[0])
        if len(y_cols) > 1 or fit_line:
            ax.legend()
        fig.tight_layout()

    def plot(self, x_column=None, y_column=None, overlay=True, **kwargs):
        plt = _ensure_plt()
        if x_column is None:
            x_lbl = 'index'
            x_vals = np.arange(self.num_rows)
            y_cols = self._numeric_cols()
        else:
            x_lbl = self._resolve_label(x_column)
            x_vals = self._columns[x_lbl]
            y_cols = [self._resolve_label(y_column)] if y_column is not None else self._numeric_cols(exclude=(x_lbl,))
        fig, ax = plt.subplots(figsize=(6.4, 4.0))
        for y_lbl in y_cols:
            ax.plot(x_vals, self._columns[y_lbl], marker='o', markersize=4, linewidth=2, label=y_lbl)
        ax.set_xlabel(x_lbl)
        if len(y_cols) == 1:
            ax.set_ylabel(y_cols[0])
        else:
            ax.legend()
        fig.tight_layout()

    def _bar_common(self, column_for_categories, select, horizontal):
        plt = _ensure_plt()
        cat_lbl = self._resolve_label(column_for_categories if column_for_categories is not None else 0)
        cats = [str(_to_val(v)) for v in self._columns[cat_lbl]]
        if select is not None:
            val_cols = [self._resolve_label(c) for c in (select if isinstance(select, (list, tuple)) else [select])]
        else:
            val_cols = self._numeric_cols(exclude=(cat_lbl,))
        if not val_cols:
            val_cols = [lbl for lbl in self._labels if lbl != cat_lbl][:1]
        pos = np.arange(len(cats))
        n_bars = max(1, len(val_cols))
        width = 0.78 / n_bars
        fig, ax = plt.subplots(figsize=(6.4, max(3.6, 0.42 * len(cats) + 1.4) if horizontal else 4.0))
        for idx, vcol in enumerate(val_cols):
            vals = np.asarray(self._columns[vcol], dtype=float)
            offset = (idx - (n_bars - 1) / 2.0) * width
            if horizontal:
                ax.barh(pos + offset, vals, height=width * 0.92, label=vcol)
            else:
                ax.bar(pos + offset, vals, width=width * 0.92, label=vcol)
        if horizontal:
            ax.set_yticks(pos)
            ax.set_yticklabels(cats)
            ax.invert_yaxis()
            ax.set_ylabel(cat_lbl)
            if len(val_cols) == 1:
                ax.set_xlabel(val_cols[0])
        else:
            ax.set_xticks(pos)
            ax.set_xticklabels(cats, rotation=20 if len(cats) > 5 else 0)
            ax.set_xlabel(cat_lbl)
            if len(val_cols) == 1:
                ax.set_ylabel(val_cols[0])
        if len(val_cols) > 1:
            ax.legend()
        fig.tight_layout()

    def bar(self, column_for_categories=None, select=None, overlay=True, **kwargs):
        self._bar_common(column_for_categories, select, False)

    def barh(self, column_for_categories=None, select=None, overlay=True, **kwargs):
        self._bar_common(column_for_categories, select, True)

    @classmethod
    def read_table(cls, filepath_or_buffer, **kwargs):
        name = str(filepath_or_buffer).split('/')[-1]
        if name == 'cones.csv':
            return cls().with_columns(
                'Flavor', make_array('strawberry', 'chocolate', 'chocolate', 'strawberry', 'chocolate', 'bubblegum'),
                'Color', make_array('pink', 'light brown', 'dark brown', 'pink', 'dark brown', 'pink'),
                'Price', make_array(3.55, 4.75, 5.25, 5.25, 5.25, 4.75),
            )
        if name == 'galton.csv':
            return cls().with_columns(
                'family', make_array('1', '1', '1', '1', '2', '2'),
                'father', make_array(78.5, 78.5, 78.5, 78.5, 75.5, 75.5),
                'mother', make_array(67.0, 67.0, 67.0, 67.0, 66.5, 66.5),
                'midparentHeight', make_array(75.43, 75.43, 75.43, 75.43, 73.66, 73.66),
                'children', make_array(4, 4, 4, 4, 4, 4),
                'childNum', make_array(1, 2, 3, 4, 1, 2),
                'gender', make_array('male', 'female', 'female', 'female', 'male', 'male'),
                'childHeight', make_array(73.2, 69.2, 69.0, 69.0, 73.5, 72.5),
            )
        if name == 'baby.csv':
            return cls().with_columns(
                'Birth Weight', make_array(120, 113, 128, 108, 136, 138),
                'Gestational Days', make_array(284, 282, 279, 282, 286, 244),
                'Maternal Age', make_array(27, 33, 28, 23, 25, 33),
                'Maternal Height', make_array(62, 64, 64, 67, 62, 62),
                'Maternal Pregnancy Weight', make_array(100, 135, 115, 125, 93, 178),
                'Maternal Smoker', make_array(False, False, True, True, False, True),
            )
        if name == 'hybrid.csv':
            return cls().with_columns(
                'vehicle', make_array('Prius (2012)', 'Prius C', 'Civic Hybrid', 'Camry Hybrid', 'Highlander Hybrid'),
                'year', make_array(2011, 2013, 2012, 2012, 2011),
                'msrp', make_array(24760, 19080, 24200, 25900, 38140),
                'acceleration', make_array(10.07, 10.21, 9.79, 8.95, 11.49),
                'mpg', make_array(50.0, 50.0, 44.0, 41.0, 28.0),
                'class', make_array('Compact', 'Compact', 'Compact', 'Midsize', 'SUV'),
            )
        if name in ('faithful.csv', 'shotput.csv', 'united_summer2015.csv', 'san_francisco_2019.csv', 'ckd.csv', 'banknote.csv'):
            if name == 'faithful.csv':
                return cls().with_columns('duration', make_array(3.6, 1.8, 3.33, 2.28, 4.53), 'wait', make_array(79, 54, 74, 62, 85))
            if name == 'shotput.csv':
                return cls().with_columns('Weight Lifted', make_array(37.5, 51.5, 61.3, 61.3, 63.6), 'Shot Put Distance', make_array(6.4, 10.2, 12.4, 13.0, 13.2))
            if name == 'united_summer2015.csv':
                return cls().with_columns('Date', make_array('6/1/15', '6/1/15', '6/2/15', '6/3/15', '6/4/15'), 'Flight Number', make_array(1902, 1716, 1440, 123, 882), 'Destination', make_array('LAS', 'ORD', 'LAX', 'JFK', 'DEN'), 'Delay', make_array(257, 11, 0, -4, 34))
            if name == 'san_francisco_2019.csv':
                return cls().with_columns('Organization Group', make_array('Public Works', 'Public Protection', 'General Administration'), 'Job', make_array('Engineer', 'Police Officer', 'Mayor'), 'Salary', make_array(145000, 162000, 342974), 'Total Compensation', make_array(198000, 224000, 439000))
            if name == 'ckd.csv':
                return cls().with_columns('Hemoglobin', make_array(11.2, 9.5, 15.1, 14.4, 10.1), 'Glucose', make_array(148, 200, 92, 88, 175), 'Class', make_array(1, 1, 0, 0, 1))
            return cls().with_columns('WaveletVar', make_array(3.62, 4.54, 3.86, -2.1, -1.5), 'WaveletSkew', make_array(8.66, 8.16, -2.63, 1.2, -3.4), 'WaveletCurt', make_array(-2.8, -2.45, 1.92, 3.1, 4.2), 'Entropy', make_array(-0.44, -1.46, 0.1, -0.5, -1.1), 'Class', make_array(0, 0, 0, 1, 1))
        raise FileNotFoundError(f"External CSV '{filepath_or_buffer}' is not bundled locally; construct sample rows with Table().with_columns(...) to test.")

    def _format_table(self, max_rows=10):
        if not self._labels:
            return "(empty Table)"
        n = self.num_rows
        shown = n if max_rows is None else min(n, max_rows)
        cols = []
        for lbl in self._labels:
            strs = [str(_to_val(self._columns[lbl][i])) for i in range(shown)]
            w = max([len(str(lbl))] + [len(s) for s in strs])
            cols.append((str(lbl), strs, w))
        header = " | ".join(lbl.ljust(w) for lbl, _, w in cols)
        sep = "-+-".join("-" * w for _, _, w in cols)
        lines = [header, sep]
        for i in range(shown):
            lines.append(" | ".join(strs[i].ljust(w) for _, strs, w in cols))
        if shown < n:
            lines.append(f"... ({n - shown} rows omitted)")
        return "\n".join(lines)

    def show(self, max_rows=None):
        print(self._format_table(max_rows=max_rows))

    def __str__(self):
        return self._format_table(max_rows=10)

    def __repr__(self):
        return self._format_table(max_rows=10)

_ds_mod = types.ModuleType('datascience')
_ds_mod.Table = Table
_ds_mod.Row = Row
_ds_mod.are = are
_ds_mod.make_array = make_array
_ds_mod.percentile = percentile
_ds_mod.sample_proportions = sample_proportions
_ds_mod.minimize = minimize
_ds_mod.np = np
sys.modules['datascience'] = _ds_mod

class _Capture:
    def __init__(self, limit):
        self.parts, self.size, self.limit, self.truncated = [], 0, limit, False
    def write(self, s):
        s = str(s)
        room = self.limit - self.size
        if len(s) > room:
            self.truncated = True
        if room > 0:
            piece = s[:room]
            self.parts.append(piece)
            self.size += len(piece)
        return len(s)
    def flush(self):
        pass

_SHOWN_FILES = ('<your code>', '<test>')

def _no_input(*args):
    raise EOFError('input() is not available in this runner')

def _base_ns():
    ns = {
        '__name__': '__main__',
        '__builtins__': __builtins__,
        'input': _no_input,
        'np': np,
        'Table': Table,
        'are': are,
        'make_array': make_array,
        'percentile': percentile,
        'sample_proportions': sample_proportions,
        'minimize': minimize,
    }
    if 'matplotlib.pyplot' in sys.modules:
        plt = sys.modules['matplotlib.pyplot']
        ns['plt'] = plt
        ns['plots'] = plt
    return ns

def _format_error(e):
    if isinstance(e, SyntaxError):
        return ''.join(traceback.format_exception_only(type(e), e))
    te = traceback.TracebackException(type(e), e, e.__traceback__)
    te.stack = traceback.StackSummary.from_list([f for f in te.stack if f.filename in _SHOWN_FILES])
    return ''.join(te.format())

def _collect_images():
    if 'matplotlib.pyplot' not in sys.modules:
        return []
    plt = sys.modules['matplotlib.pyplot']
    imgs = []
    try:
        for num in list(plt.get_fignums()):
            fig = plt.figure(num)
            buf = io.BytesIO()
            fig.savefig(buf, format='png', dpi=120, bbox_inches='tight')
            b64 = base64.b64encode(buf.getvalue()).decode('ascii')
            imgs.append('data:image/png;base64,' + b64)
            buf.close()
    finally:
        plt.close('all')
    return imgs

def run_student(src, limit):
    out = _Capture(limit)
    ns = _base_ns()
    linecache.cache['<your code>'] = (len(src), None, src.splitlines(True), '<your code>')
    saved = sys.stdout, sys.stderr, sys.getrecursionlimit()
    sys.stdout = sys.stderr = out
    error = None
    images = []
    try:
        tree = ast.parse(src, '<your code>', 'exec')
        if tree.body and isinstance(tree.body[-1], ast.Expr):
            last_expr = ast.Expression(tree.body.pop().value)
            exec(compile(tree, '<your code>', 'exec'), ns)
            val = eval(compile(last_expr, '<your code>', 'eval'), ns)
            if val is not None:
                print(repr(val))
        else:
            exec(compile(tree, '<your code>', 'exec'), ns)
        images = _collect_images()
    except BaseException as e:
        error = _format_error(e)
        if 'matplotlib.pyplot' in sys.modules:
            sys.modules['matplotlib.pyplot'].close('all')
    finally:
        sys.stdout, sys.stderr = saved[0], saved[1]
        sys.setrecursionlimit(saved[2])
        ns.clear()
    return ''.join(out.parts), error, out.truncated, images

def _flags(example):
    flags = 0
    for flag, on in example.options.items():
        flags = flags | flag if on else flags & ~flag
    return flags

def run_case(src, setup, case_src, limit):
    ns = _base_ns()
    linecache.cache['<your code>'] = (len(src), None, src.splitlines(True), '<your code>')
    saved = sys.stdout, sys.stderr, sys.getrecursionlimit()
    result = {'status': 'passed', 'examples': [], 'error': None}
    try:
        sys.stdout = sys.stderr = _Capture(limit)
        try:
            if setup:
                exec(compile(setup, '<test setup>', 'exec'), ns)
            exec(compile(src, '<your code>', 'exec'), ns)
        except BaseException as e:
            result['status'] = 'error'
            result['error'] = _format_error(e)
            return json.dumps(result)
        examples = doctest.DocTestParser().get_examples(case_src)
        checker = doctest.OutputChecker()
        if not examples:
            result['status'] = 'error'
            result['error'] = 'This test case has no >>> examples.'
        for ex in examples:
            cap = _Capture(limit)
            sys.stdout = sys.stderr = cap
            linecache.cache['<test>'] = (len(ex.source), None, ex.source.splitlines(True), '<test>')
            exc = None
            try:
                exec(compile(ex.source, '<test>', 'single'), ns)
            except BaseException as e:
                exc = e
            sys.stdout, sys.stderr = saved[0], saved[1]
            got = ''.join(cap.parts)
            item = {'source': ex.source, 'want': ex.want, 'got': got, 'ok': False, 'error': None, 'truncated': cap.truncated}
            if exc is None:
                item['ok'] = checker.check_output(ex.want, got, _flags(ex))
            elif ex.exc_msg is not None:
                item['ok'] = checker.check_output(ex.exc_msg, traceback.format_exception_only(type(exc), exc)[-1], _flags(ex))
                item['error'] = None if item['ok'] else _format_error(exc)
            else:
                item['error'] = _format_error(exc)
            if not item['ok']:
                result['status'] = 'failed'
            result['examples'].append(item)
        return json.dumps(result)
    finally:
        sys.stdout, sys.stderr = saved[0], saved[1]
        sys.setrecursionlimit(saved[2])
        ns.clear()
`;

  function workerMain() {
    let py = null;
    let runStudent = null;
    let runCase = null;
    let mplLoaded = false;
    self.onmessage = async (e) => {
      const m = e.data;
      if (m.type === 'init') {
        try {
          importScripts(m.indexURL + 'pyodide.js');
          py = await self.loadPyodide({ indexURL: m.indexURL });
          await py.loadPackage(['numpy']);
          py.setStdin({ error: true });
          py.runPython(m.harness);
          runStudent = py.globals.get('run_student');
          runCase = py.globals.get('run_case');
          self.postMessage({ type: 'ready', version: py.version });
        } catch (err) {
          self.postMessage({ type: 'init-error', message: String((err && err.message) || err) });
        }
      } else if (m.type === 'run') {
        try {
          if (m.loadMpl && !mplLoaded) {
            await py.loadPackage(['matplotlib']);
            mplLoaded = true;
          }
          const r = runStudent(m.code, m.limit);
          const [stdout, error, truncated, images] = r.toJs();
          r.destroy();
          self.postMessage({ type: 'result', id: m.id, stdout, error: error || null, truncated: !!truncated, images: images || [] });
        } catch (err) {
          self.postMessage({ type: 'crash', id: m.id, message: String((err && err.message) || err) });
        }
      } else if (m.type === 'test') {
        try {
          self.postMessage({ type: 'case', id: m.id, json: runCase(m.code, m.setup, m.input, m.limit) });
        } catch (err) {
          self.postMessage({ type: 'crash', id: m.id, message: String((err && err.message) || err) });
        }
      }
    };
  }

  let worker = null;
  let starting = null;
  let chain = Promise.resolve();
  let seq = 0;

  function discard() {
    if (worker) worker.terminate();
    worker = null;
  }

  function startWorker() {
    if (worker) return Promise.resolve(worker);
    if (starting) return starting;
    starting = new Promise((resolve, reject) => {
      const src = `(${workerMain.toString()})();`;
      const url = URL.createObjectURL(new Blob([src], { type: 'text/javascript' }));
      const w = new Worker(url);
      URL.revokeObjectURL(url);
      const fail = (message) => { clearTimeout(timer); w.terminate(); reject(new Error(message)); };
      const timer = setTimeout(() => fail('Loading Python took too long.'), config.LOAD_TIMEOUT_MS);
      w.onmessage = (e) => {
        if (e.data.type === 'ready') { clearTimeout(timer); w.onmessage = null; w.onerror = null; worker = w; resolve(w); }
        else if (e.data.type === 'init-error') fail(e.data.message);
      };
      w.onerror = (e) => { e.preventDefault(); fail(e.message || 'The Python worker could not start.'); };
      w.postMessage({ type: 'init', indexURL: config.indexURL, harness: HARNESS });
    }).finally(() => { starting = null; });
    return starting;
  }

  function request(w, msg, ms) {
    return new Promise((resolve) => {
      const t0 = performance.now();
      const finish = (r) => {
        clearTimeout(timer);
        w.onmessage = null; w.onerror = null;
        resolve(Object.assign({}, r, { ms: Math.round(performance.now() - t0) }));
      };
      const timer = setTimeout(() => { discard(); finish({ type: 'timeout' }); }, ms);
      w.onmessage = (e) => {
        if (e.data.id !== msg.id) return;
        if (e.data.type === 'crash') discard();
        finish(e.data);
      };
      w.onerror = (e) => { e.preventDefault(); discard(); finish({ type: 'crash', message: e.message || 'Python stopped unexpectedly.' }); };
      w.postMessage(msg);
    });
  }

  let mplRequested = false;
  const usesPlotting = (code) => /\b(matplotlib|pyplot|plt|plots)\b|\.(hist|scatter|plot|bar|barh)\s*\(/.test(code);

  async function execute(code, onPhase, tests) {
    const t0 = performance.now();
    const base = { stdout: '', error: null, truncated: false, images: [] };
    if (!worker) { mplRequested = false; onPhase('loading'); }
    let w;
    try {
      w = await startWorker();
    } catch (err) {
      const r = Object.assign(base, { status: 'load-error', message: err.message, ms: Math.round(performance.now() - t0) });
      if (tests) r.tests = runTestsSkipped(tests, 'load-error');
      return r;
    }
    const needMpl = usesPlotting(code);
    const timeoutMs = needMpl && !mplRequested ? 45000 : config.RUN_TIMEOUT_MS;
    if (needMpl) mplRequested = true;
    onPhase('running');
    const m = await request(w, { type: 'run', id: ++seq, code, limit: config.OUTPUT_LIMIT, loadMpl: needMpl }, timeoutMs);
    const r = Object.assign(base,
      m.type === 'timeout' ? { status: 'timeout', ms: m.ms }
        : m.type === 'crash' ? { status: 'crash', message: m.message, ms: m.ms }
          : { status: m.error ? 'error' : 'ok', stdout: m.stdout, error: m.error || null, truncated: !!m.truncated, images: m.images || [], ms: m.ms });
    if (tests) r.tests = r.status === 'ok' ? await runTests(code, tests, onPhase) : runTestsSkipped(tests, r.status);
    return r;
  }

  function testCases(tests) {
    return tests.cases.map((c, i) => ({ name: c.name || `Case ${i + 1}`, origin: c.origin || null, input: c.input, status: 'not-run', examples: [], error: null, ms: 0 }));
  }
  function runTestsSkipped(tests, reason) {
    const cases = testCases(tests);
    return { total: cases.length, passed: 0, notRun: cases.length, reason, cases };
  }
  async function runTests(code, tests, onPhase) {
    const summary = runTestsSkipped(tests, null);
    const { cases } = summary;
    for (let i = 0; i < cases.length; i++) {
      if (!worker) { summary.reason = 'stopped'; break; }
      onPhase('testing', { done: i, total: cases.length });
      const m = await request(worker, { type: 'test', id: ++seq, code, setup: tests.setup || '', input: cases[i].input, limit: config.CASE_OUTPUT_LIMIT }, config.RUN_TIMEOUT_MS);
      summary.notRun--;
      cases[i].ms = m.ms;
      if (m.type === 'timeout') { cases[i].status = 'timeout'; continue; }
      if (m.type === 'crash') { cases[i].status = 'error'; cases[i].error = 'Python stopped unexpectedly while running this case.'; continue; }
      const c = JSON.parse(m.json);
      Object.assign(cases[i], { status: c.status, examples: c.examples, error: c.error });
      if (c.status === 'passed') summary.passed++;
    }
    return summary;
  }

  window.CS61A_RUNNER = {
    version: PYODIDE_VERSION,
    config,
    get ready() { return !!worker; },
    run(code, opts) {
      const onPhase = (opts && opts.onPhase) || (() => {});
      const tests = opts && opts.tests && Array.isArray(opts.tests.cases) && opts.tests.cases.length ? opts.tests : null;
      const p = chain.then(() => execute(String(code), onPhase, tests));
      chain = p.catch(() => {});
      return p;
    },
  };
})();
