// Study guides for Learning Insights (Exam Mode results & Practice review) across all 14 Data 8 topics.
// Keyed by topic ids in data/exams/data8/catalog.json.

window.CS61A_GUIDES = {
  expressions: [
    {
      title: 'NumPy arrays & element-wise arithmetic (Ch 5)',
      body: '`make_array(...)` creates a NumPy array where all elements share a single type. Arithmetic (`+`, `-`, `*`, `/`, `**`) and comparison operators act **element-wise**. Remember `np.arange(start, stop, step)` includes `start` and excludes `stop`.',
      code: `>>> a = make_array(2, 4, 6)
>>> a * 2 + 1
array([ 5,  9, 13])
>>> np.arange(1, 7, 2)
array([1, 3, 5])`,
      pitfall: '`make_array(1, "two")` converts `1` into the string `"1"` because NumPy arrays are homogeneous. Use `.item(i)` (0-indexed) to extract a native Python scalar.',
    },
    {
      title: 'Strings, ints, floats & booleans (Ch 3–4)',
      body: 'Integer division `//` vs float division `/`: `/` always produces a `float` in Python 3. `abs`, `round`, `min`, `max`, `sum`, and `len` work on arrays or numbers; `np.diff(arr)` returns an array of length `len(arr) - 1`.',
      code: `>>> np.diff(make_array(10, 15, 12))
array([ 5, -3])
>>> "data-8".split("-")
['data', '8']`,
      pitfall: '`a = b` binds a name; later reassigning `b` does not retroactively change `a`.',
    },
  ],

  causality: [
    {
      title: 'Association vs. causation & confounding (Ch 2, 12.2)',
      body: 'An **observational study** compares pre-existing groups and can only establish **association** because **confounding factors** may differ between treatment and control groups. Only a **randomized controlled experiment (RCT)** can establish **causation** (provided sample size is adequate and differences are statistically significant).',
      pitfall: 'Randomly *sampling* from a population lets you **generalize** to that population, whereas randomly *assigning* subjects to treatment vs. control lets you infer **causality**.',
    },
    {
      title: 'John Snow & natural experiments (Ch 2.1–2.4)',
      body: 'Snow’s Grand Experiment worked because households served by the Southwark & Vauxhall vs. Lambeth water companies were mixed on the same streets, making the assignment effectively random with respect to confounding variables like poverty or elevation.',
      pitfall: 'Even in an RCT, a small p-value is still needed to rule out chance variation from the random assignment itself.',
    },
  ],

  tables: [
    {
      title: 'Table immutability & column/row selection (Ch 6)',
      body: 'Almost every Data 8 `Table` method returns a **new Table** without mutating the original (`select`, `drop`, `where`, `sort`, `with_column`, `relabeled`, `take`, `exclude`). Use `.column(label)` to get an array and `.num_rows` / `.num_columns` for dimensions.',
      code: `>>> t = Table().with_columns('Item', make_array('A', 'B', 'C'), 'Price', make_array(3, 5, 2))
>>> t.where('Price', are.above(2)).sort('Price', descending=True).column('Item')
array(['B', 'A'], dtype='<U1')`,
      pitfall: 'Forgetting to assign `t = t.where(...)` leaves `t` unchanged! Also distinguish `t.select("col")` (returns a 1-column **Table**) from `t.column("col")` (returns a **NumPy array**).',
    },
    {
      title: 'are.* predicates & interval endpoints (Ch 6.2)',
      body: '`are.between(a, b)` matches `a <= x < b` (half-open on the right), whereas `are.between_or_equal_to(a, b)` includes both endpoints and `are.strictly_between(a, b)` excludes both.',
      code: `>>> t = Table().with_column('x', make_array(1, 2, 3))
>>> t.where('x', are.between(1, 3)).num_rows
2`,
      pitfall: '`are.containing(sub)` checks whether each cell contains `sub`; `are.contained_in(seq)` checks whether each cell is inside `seq`.',
    },
  ],

  viz: [
    {
      title: 'Density-scale histograms (Ch 7.2)',
      body: 'In Data 8 histograms, **area represents percentage** (proportion × 100%): `area = width × height`, so `height = (% in bin) / width`. Total area across all bins equals **100%**. Bins follow `[left, right)` except the rightmost bin `[left, right]`.',
      code: `>>> # Bin [10, 20) has width 10 and height 3.5 (% per unit):
>>> percent_in_bin = 10 * 3.5
>>> percent_in_bin
35.0`,
      pitfall: 'Never read bar **height** as percentage when bin widths vary! Always multiply `width × height` to get the percent of individuals.',
    },
    {
      title: 'Choosing the right plot (Ch 7.1–7.3)',
      body: 'Use **bar / barh** for one categorical + one numerical (count/frequency) variable; **histogram** for one numerical variable; **line plot (`plot`)** for sequential/time trends; **scatter plot** for two numerical variables.',
      pitfall: 'Using `group` + `barh` on overlapping categories or plotting an unsorted categorical variable on a line plot can mislead readers.',
    },
  ],

  'functions-groups': [
    {
      title: 'apply, group, pivot & join (Ch 8)',
      body: '`t.apply(fn, col)` returns a **NumPy array** (not a Table). `t.group(col, collect)` produces one row per unique `col` value, naming aggregated columns `<orig> <collect_name>`. `t.pivot(cols, rows, values, collect)` creates a 2D grid. `t.join(colA, tblB, colB)` keeps only matching pairs (inner join).',
      code: `>>> cones = Table.read_table('cones.csv')
>>> cones.group('Flavor', np.mean).column('Price mean')
array([4.75      , 4.91666667, 4.4       ])`,
      pitfall: '`t.group([col1, col2])` puts every pair in rows, whereas `t.pivot(col1, col2)` puts `col1` across columns (alphabetically) and `col2` down rows. `t.pivot(c, r, vals)` with `vals` **requires** a `collect` function!',
    },
    {
      title: 'Writing helper functions for apply (Ch 8.1)',
      body: 'When `t.apply(fn, col1, col2)` passes 2 columns, `fn` must take **2 arguments**. When `t.apply(fn)` is called with *no* column arguments, `fn` receives each `Row` object and reads fields with `row.item("col")`.',
      pitfall: 'Avoid modifying global variables inside `apply`; return the computed scalar directly.',
    },
  ],

  'iteration-chance': [
    {
      title: 'Conditionals, for-loops & simulation pattern (Ch 9.1–9.3)',
      body: 'Data 8 simulations follow a 4-step pattern: initialize an empty outcomes array `outcomes = make_array()`, loop `for i in np.arange(n):`, simulate one trial inside the body, and record via `outcomes = np.append(outcomes, one_result)`.',
      code: `>>> outcomes = make_array()
>>> for i in np.arange(5):
...     outcomes = np.append(outcomes, np.random.choice(make_array(0, 1)))
>>> len(outcomes)
5`,
      pitfall: '`np.append(arr, val)` does **not** mutate `arr` in place — you must reassign `outcomes = np.append(outcomes, val)`!',
    },
    {
      title: 'Multiplication, complement & addition rules (Ch 9.5)',
      body: 'For independent or sequential events, `P(A and B) = P(A) × P(B | A)`. Always check **at least one** probabilities using the complement rule: `P(at least one) = 1 - P(none)`.',
      pitfall: 'The addition rule `P(A or B) = P(A) + P(B)` only holds when `A` and `B` are **mutually exclusive** (disjoint); otherwise subtract `P(A and B)`.',
    },
  ],

  sampling: [
    {
      title: 'Probability samples & Law of Averages (Ch 10)',
      body: 'A **probability sample** gives every individual a known non-zero chance of selection (`tbl.sample(k, with_replacement=...)`). By the **Law of Averages**, as sample size grows, the empirical distribution of a random sample converges to the population distribution.',
      code: `>>> cones = Table.read_table('cones.csv')
>>> cones.sample(4, with_replacement=True).num_rows
4`,
      pitfall: 'In Data 8, `tbl.sample(k)` defaults to `with_replacement=True` and `k=tbl.num_rows`. Convenience or voluntary-response samples cannot fix bias simply by making `n` larger.',
    },
  ],

  'hypothesis-ab': [
    {
      title: 'Null/Alternative hypotheses, TVD & p-values (Ch 11)',
      body: 'Simulate the statistic **assuming the null hypothesis is true**. For categorical distributions across multiple categories, use **Total Variation Distance**: `TVD = 0.5 * sum(abs(dist1 - dist2))`. The **p-value** is the proportion of simulated statistics at least as extreme as the observed statistic in the direction of the alternative.',
      code: `>>> obs = make_array(0.26, 0.74)
>>> model = make_array(0.25, 0.75)
>>> tvd = sum(abs(obs - model)) / 2
>>> round(tvd, 4)
0.01`,
      pitfall: 'A p-value is **NOT** the probability that the null hypothesis is true! It is `P(data as/more extreme | H0 is true)`. Conventional cutoffs: 5% (statistically significant) and 1% (highly statistically significant).',
    },
    {
      title: 'A/B testing via permutation (Ch 12)',
      body: 'Under the null hypothesis that two groups come from the same underlying distribution, randomly permute the group labels (`tbl.sample(with_replacement=False).column(group_col)`), attach them back, and recompute the group difference.',
      pitfall: 'For permutation tests, **always** sample **without** replacement (`with_replacement=False`). Calling `sample()` without arguments samples *with* replacement (bootstrap), which is wrong for A/B permutation tests!',
    },
  ],

  'bootstrap-ci': [
    {
      title: 'Percentiles & the Bootstrap (Ch 13.1–13.3)',
      body: 'The **bootstrap** resamples `n` rows **with replacement** (`sample.sample()`) from the original random sample to mimic drawing new samples from the population. A 95% confidence interval takes `[percentile(2.5, stats), percentile(97.5, stats)]`.',
      code: `>>> arr = make_array(10, 20, 30, 40, 50)
>>> percentile(50, arr)
30`,
      pitfall: 'Correct interpretation of a 95% CI: *"We are 95% confident that our interval contains the true population parameter"* (or ~95% of intervals constructed this way capture the parameter). It does **NOT** mean 95% of data points fall inside the interval, nor that there is a 95% chance the parameter moves!',
    },
    {
      title: 'Testing hypotheses with Confidence Intervals (Ch 13.4)',
      body: 'To test `H0: parameter = c` vs `HA: parameter != c` at the `p%` significance level, construct a `(100 - p)%` confidence interval. Reject `H0` if and only if `c` falls **outside** the confidence interval.',
      pitfall: 'The bootstrap fails when estimating extreme values (`min`/`max`), when the original sample is not representative, or when the sample size is very small (`n < ~15`).',
    },
  ],

  'normal-clt': [
    {
      title: 'Mean, SD, Chebyshev & Normal curve (Ch 14.1–14.3)',
      body: '**Standard units**: `z = (x - mean) / SD`. By **Chebyshev’s bound** (holds for *any* distribution), at least `1 - 1/z^2` of values lie within `z` SDs of the mean. For roughly **Normal** distributions, **68% / 95% / 99.7%** lie within `1 / 2 / 3` SDs.',
      code: `>>> x = make_array(10, 12, 14, 16, 18)
>>> z = (x - np.mean(x)) / np.std(x)
>>> round(np.mean(z), 6), round(np.std(z), 6)
(0.0, 1.0)`,
      pitfall: 'Data 8 uses `np.std` (`ddof=0`, population SD formula). Shifting a dataset by `+c` changes the mean by `+c` and leaves the SD unchanged; multiplying by `c` scales both the mean and SD by `|c|`.',
    },
    {
      title: 'Central Limit Theorem & Sample Size (Ch 14.4–14.6)',
      body: 'For large i.i.d. random samples of size `n`, the distribution of the **sample mean** (and sum) is roughly **Normal** regardless of population shape, with mean = `pop_mean` and **SD of sample mean = `pop_SD / sqrt(n)`**. To cut CI width (or SD) by a factor of `k`, multiply sample size `n` by `k^2`.',
      pitfall: 'The CLT applies to the **sample mean / sample proportion / sum**, **NOT** to the histogram of a single large sample (which just looks like the population distribution) and **NOT** directly to the sample median.',
    },
  ],

  regression: [
    {
      title: 'Correlation coefficient r (Ch 15.1)',
      body: '`r = mean(z_x * z_y)` measures the strength and direction of **linear** association (`-1 <= r <= 1`). `r` is unitless, symmetric in `x` and `y`, and unaffected by shifting or positive rescaling.',
      code: `>>> x = make_array(1, 2, 3, 4)
>>> y = make_array(2, 4, 6, 8)
>>> r = np.mean(((x - np.mean(x)) / np.std(x)) * ((y - np.mean(y)) / np.std(y)))
>>> round(r, 4)
1.0`,
      pitfall: '`r = 0` only means no *linear* association — a strong parabola (`y = x^2`) can have `r = 0`! Outliers can dramatically distort `r`.',
    },
    {
      title: 'Regression line & Least Squares (Ch 15.2–15.4)',
      body: 'In original units: `slope = r * (SD_y / SD_x)` and `intercept = mean_y - slope * mean_x`. The regression line always passes through `(mean_x, mean_y)` and minimizes Root Mean Squared Error (**RMSE**). Because of **regression to the mean**, predicting `y` from `x` in standard units gives `z_y_hat = r * z_x`.',
      pitfall: 'If `|r| < 1`, predicted `y` is closer to `mean_y` (in SDs) than `x` is to `mean_x`. Never swap `SD_y / SD_x` into `SD_x / SD_y`!',
    },
  ],

  'residuals-inference': [
    {
      title: 'Residuals & visual diagnostics (Ch 15.5–15.6)',
      body: 'A **residual** is `e = actual_y - predicted_y`. For least-squares regression: `mean(residuals) = 0`, correlation between `x` and residuals is `0`, and `SD(fitted) = |r| * SD(y)` while `SD(residuals) = sqrt(1 - r^2) * SD(y)`.',
      pitfall: 'A **curved** pattern in the residual plot means a linear fit is inappropriate; uneven vertical spread (**heteroscedasticity**) invalidates constant-width prediction intervals.',
    },
    {
      title: 'Inference for the true slope (Ch 16)',
      body: 'Under the **regression model** (`y = true_slope * x + true_intercept + random_noise`), bootstrap rows `(x, y)` with replacement to build a confidence interval for the **true slope**. Check whether `0` lies inside the CI to test `H0: true_slope = 0`.',
      pitfall: 'To test whether the true slope could be `0`, check the CI for the **slope**, NOT the intercept.',
    },
  ],

  classification: [
    {
      title: 'k-Nearest Neighbors & distance (Ch 17)',
      body: 'Compute Euclidean distance `sqrt(sum((pt1 - pt2)**2))` between a test point and every point in the **training set**, sort ascending, take the `k` closest training rows (`take(np.arange(k))`), and predict the majority class.',
      code: `>>> p1, p2 = make_array(1, 2), make_array(4, 6)
>>> float(np.sqrt(sum((p1 - p2) ** 2)))
5.0`,
      pitfall: 'Always split into **training** and **test** sets *before* evaluating accuracy; measuring accuracy on the training set overstates performance (especially at `k = 1`, which gets ~100% training accuracy!). Also standardize features if scales differ wildly.',
    },
  ],

  bayes: [
    {
      title: 'Bayes’ Rule & Tree Diagrams (Ch 18)',
      body: 'Update prior probabilities with new evidence: `P(A | B) = P(A and B) / P(B) = [P(A) * P(B | A)] / [P(A) * P(B | A) + P(not A) * P(B | not A)]`. Tree diagrams split first by true state (prior), then by test result (sensitivity / false positive rate).',
      code: `>>> prior_pos = 0.01
>>> sens, fpr = 0.95, 0.05
>>> p_pos_given_plus = (prior_pos * sens) / (prior_pos * sens + (1 - prior_pos) * fpr)
>>> round(p_pos_given_plus, 4)
0.161`,
      pitfall: 'Never confuse `P(Disease | Positive)` with `P(Positive | Disease)` (the **prosecutor’s fallacy**)! When the base rate (`prior`) is very small, even a 95% accurate test can have mostly false positives.',
    },
  ],
};
