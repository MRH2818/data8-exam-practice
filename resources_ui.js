// Data 8 Fall 2026 Textbook, Discussions, Schedule, Python Reference & Resource Hub UI
window.DATA8_RESOURCES_UI = (function () {
  'use strict';

  const R = window.DATA8_RESOURCES || {};
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  })[c]);

  const ICON_BOOK = '<svg class="d8-btn-ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M2 5.5A2.5 2.5 0 0 1 4.5 3H12v16H4.5A2.5 2.5 0 0 0 2 21V5.5z"/><path d="M22 5.5A2.5 2.5 0 0 0 19.5 3H12v16h7.5a2.5 2.5 0 0 1 2.5 2V5.5z"/></svg>';
  const ICON_DOC = '<svg class="d8-btn-ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 12h6M9 16h4"/></svg>';

  let modalEl = null;
  let state = { tab: 'discussions', query: '', scope: 'all', openChapter: null, refView: 'sheet', activeSheetPage: '1' };

  function escWithCode(s) {
    return esc(s).replace(/`([^`]+)`/g, '<code>$1</code>');
  }

  function cleanDigestPara(para, sec) {
    let text = String(para || '').replace(/\s+/g, ' ').trim();
    if (!text) return '';
    text = text.replace(/^Downloads\s+Download\s+/i, '');
    if (sec && sec.num) {
      const escNum = String(sec.num).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      text = text.replace(new RegExp(`^${escNum}\\s+`), '');
    }
    if (sec && sec.title) {
      const escTitle = String(sec.title).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      const idx = text.toLowerCase().indexOf(String(sec.title).toLowerCase());
      if (idx === 0) {
        text = text.slice(sec.title.length).trim();
      } else if (idx > 0 && idx < 50) {
        text = text.slice(idx + sec.title.length).trim();
      } else {
        text = text.replace(new RegExp(`^${escTitle}\\s+`, 'i'), '');
      }
    }
    for (const code of (sec && sec.codeExamples) || []) {
      const flat = String(code || '').replace(/\s+/g, ' ').trim();
      if (flat && text.startsWith(flat)) {
        text = text.slice(flat.length).trim();
      }
    }
    const setupPatterns = [
      /^#[^\n]*?\s+(?=(?:from|import|%|path_data|matplotlib|plots|plt|np|warnings)\b)/,
      /^from\s+[\w.]+\s+import\s+(?:\*|[\w., ]+?)(?=\s+(?:from|import|%|path_data|matplotlib|plots|plt|np|warnings|[A-Z0-9])|$)\s*/,
      /^import\s+[\w.]+(?:\s+as\s+\w+)?\s*/,
      /^%matplotlib\s+\w+\s*/,
      /^path_data\s*=\s*['"][^'"]*['"]\s*/,
      /^(?:matplotlib\.use|plots\.style\.use|plt\.style\.use|np\.set_printoptions|warnings\.simplefilter)\([^)]*\)\s*/,
      /^warnings\.simplefilter\([^)]*\([^)]*\)[^)]*\)\s*/,
    ];
    let changed = true;
    while (changed && text) {
      changed = false;
      for (const re of setupPatterns) {
        const next = text.replace(re, '').trim();
        if (next !== text) {
          text = next;
          changed = true;
        }
      }
    }
    text = text.replace(/^\d+\.\d+\.\d+\s+[^¶]+¶\s*/, '').trim();
    return text;
  }

  function digestForChapter(chNum) {
    const D = window.DATA8_TEXTBOOK_DIGEST || {};
    return D[String(chNum)] || null;
  }

  function scopeMatch(itemScope) {
    if (state.scope === 'all') return true;
    const s = String(itemScope || '').toLowerCase();
    if (state.scope === 'mt1') return s.includes('midterm 1');
    if (state.scope === 'mt2') return s.includes('midterm 2');
    if (state.scope === 'final') return s.includes('final');
    return true;
  }

  function queryMatch(text) {
    const q = state.query.trim().toLowerCase();
    if (!q) return true;
    return String(text || '').toLowerCase().includes(q);
  }

  function renderDiscussions() {
    const list = (R.DISCUSSIONS || []).filter((d) => {
      if (!scopeMatch(d.scope)) return false;
      return queryMatch(`disc ${d.num} ${d.title} ${d.date} ${d.chapters.join(' ')}`);
    });
    const folder = (R.COURSE_LINKS || []).find((l) => l.label.includes('Student Materials'));
    return `
      <div class="d8-info-bar">
        <span>All 14 Fall 2026 Discussion worksheets &amp; solutions from <code>data8.org/fa26/</code>.</span>
        ${folder ? `<a class="btn btn-sm" href="${esc(folder.url)}" target="_blank" rel="noopener">Open Student Materials Drive ↗</a>` : ''}
      </div>
      <div class="d8-grid">
        ${list.map((d) => `
          <article class="d8-card">
            <div class="d8-card-top">
              <span class="d8-badge">Disc ${d.num}</span>
              <span class="d8-meta">${esc(d.week)} · ${esc(d.date)}</span>
              <span class="d8-scope">${esc(d.scope)}</span>
            </div>
            <h3>${esc(d.title)}</h3>
            <p class="d8-sub">Textbook sections: ${d.chapters.map((c) => `<code>Ch ${esc(c)}</code>`).join(' ')}</p>
            ${d.solutionsNote ? `<p class="d8-note">${esc(d.solutionsNote)}</p>` : ''}
            <div class="d8-actions">
              <a class="btn btn-sm" href="${esc(d.pageUrl)}" target="_blank" rel="noopener">Page ↗</a>
              <a class="btn btn-sm" href="${esc(d.blankUrl)}" target="_blank" rel="noopener">Worksheet ↗</a>
              ${d.solutionsUrl
                ? `<a class="btn btn-sm" href="${esc(d.solutionsUrl)}" target="_blank" rel="noopener">Solutions ↗</a>`
                : `<a class="btn btn-sm" href="${esc(d.materialsFolderUrl)}" target="_blank" rel="noopener">Materials Folder ↗</a>`}
              <button class="btn btn-sm btn-primary" data-d8-practice="${esc(d.topicIds.join(','))}">Practice Topic →</button>
            </div>
          </article>
        `).join('') || '<p class="d8-empty">No discussions match your filter.</p>'}
      </div>`;
  }

  function renderTextbook() {
    const list = (R.TEXTBOOK_CHAPTERS || []).filter((ch) => {
      if (!scopeMatch(ch.scope)) return false;
      const secText = ch.sections.map((s) => `${s.num} ${s.title}`).join(' ');
      return queryMatch(`chapter ${ch.num} ${ch.title} ${ch.blurb} ${secText}`);
    });
    return `
      <div class="d8-info-bar">
        <span><em>Computational and Inferential Thinking</em> (all 18 chapters &amp; 71 sections downloaded locally from <code>inferentialthinking.com</code>).</span>
        <button class="btn btn-sm btn-primary" data-d8-practice="ALL" data-d8-tb="1">Practice Textbook Questions →</button>
      </div>
      <div class="d8-ch-list">
        ${list.map((ch) => {
          const isOpen = state.openChapter === ch.num;
          const dig = digestForChapter(ch.num);
          return `
            <article class="d8-ch-card" id="d8-ch-${esc(ch.num)}">
              <div class="d8-ch-head">
                <div>
                  <div class="d8-card-top">
                    <span class="d8-badge">Chapter ${esc(ch.num)}</span>
                    <span class="d8-meta">${esc(ch.lectures)}</span>
                    <span class="d8-scope">${esc(ch.scope)}</span>
                  </div>
                  <h3><a href="${esc(ch.url)}" target="_blank" rel="noopener">${esc(ch.title)} ↗</a></h3>
                  <p class="d8-sub">${escWithCode(ch.blurb)}</p>
                </div>
                <div class="d8-ch-btns">
                  ${dig ? `<button class="btn btn-sm" data-d8-toggle-ch="${esc(ch.num)}" aria-expanded="${isOpen}">${ICON_BOOK}${isOpen ? 'Hide Local Notes' : 'Read Notes &amp; Code'}</button>` : ''}
                  <button class="btn btn-sm btn-primary" data-d8-practice="${esc(ch.topicIds.join(','))}" data-d8-tb="1">Practice Ch ${esc(ch.num)} →</button>
                </div>
              </div>
              <div class="d8-sec-pills">
                ${ch.sections.map((s) => `<a class="d8-sec-pill" href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.num)} ${esc(s.title)} ↗</a>`).join('')}
              </div>
              ${isOpen && dig ? `
                <div class="d8-digest">
                  ${dig.sections.map((s) => {
                    const paras = (s.summary || []).map((p) => cleanDigestPara(p, s)).filter(Boolean).slice(0, 2);
                    return `
                    <div class="d8-dig-sec">
                      <h4><a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.num)} ${esc(s.title)} ↗</a></h4>
                      ${paras.map((p) => `<p>${esc(p)}</p>`).join('')}
                      ${(s.codeExamples || []).slice(0, 1).map((c) => `<pre class="d8-code"><code>${esc(c)}</code></pre>`).join('')}
                    </div>`;
                  }).join('')}
                </div>` : ''}
            </article>`;
        }).join('') || '<p class="d8-empty">No chapters match your filter.</p>'}
      </div>`;
  }

  function renderSchedule() {
    const weeks = (R.SCHEDULE || []).filter((w) => {
      if (!scopeMatch(w.scope)) return false;
      const text = w.week + ' ' + w.items.map((it) => `${it.date} ${it.lecture || ''} ${it.assignment || ''} ${it.exam || ''} ${it.note || ''}`).join(' ');
      return queryMatch(text);
    });
    const discMap = Object.fromEntries((R.DISCUSSIONS || []).map((d) => [d.num, d]));
    const secUrl = (r) => {
      const chNum = r.split('.')[0];
      const ch = (R.TEXTBOOK_CHAPTERS || []).find((c) => c.num === chNum);
      if (!ch) return 'https://inferentialthinking.com/';
      const sec = ch.sections.find((s) => s.num === r);
      return sec ? sec.url : ch.url;
    };
    return `
      <div class="d8-quick-links">
        ${(R.COURSE_LINKS || []).map((l) => `<a class="d8-sec-pill" href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.label)} ↗</a>`).join('')}
      </div>
      <div class="d8-table-wrap">
        <table class="d8-sched-table">
          <thead><tr><th>Week</th><th>Date</th><th>Lecture / Event</th><th>Reading</th><th>Discussion / Lab / HW</th></tr></thead>
          <tbody>
            ${weeks.map((w) => w.items.map((it, idx) => {
              const d = it.disc ? discMap[it.disc] : null;
              return `<tr>
                ${idx === 0 ? `<td rowspan="${w.items.length}" class="d8-wk"><strong>${esc(w.week)}</strong><small>${esc(w.scope)}</small></td>` : ''}
                <td class="d8-dt">${esc(it.date)}</td>
                <td>
                  ${it.lecture ? `<a href="${esc(it.lectureUrl)}" target="_blank" rel="noopener">${esc(it.lecture)} ↗</a>` : ''}
                  ${it.exam ? `<span class="d8-exam-pill">${esc(it.exam)}</span>` : ''}
                  ${it.note ? `<span class="d8-muted">${esc(it.note)}</span>` : ''}
                </td>
                <td>${(it.readings || []).map((r) => `<a class="d8-rd" href="${esc(secUrl(r))}" target="_blank" rel="noopener">Ch ${esc(r)}</a>`).join(' ')}</td>
                <td>
                  ${d ? `<a href="${esc(d.pageUrl)}" target="_blank" rel="noopener">Disc ${d.num}</a> (<a href="${esc(d.blankUrl)}" target="_blank" rel="noopener">Sheet</a>${d.solutionsUrl ? ` · <a href="${esc(d.solutionsUrl)}" target="_blank" rel="noopener">Sol</a>` : ''}) ` : ''}
                  ${it.lab ? `<a href="${esc(it.labUrl)}" target="_blank" rel="noopener">${esc(it.lab)} ↗</a> ` : ''}
                  ${it.assignment ? `<a href="${esc(it.assignmentUrl)}" target="_blank" rel="noopener">${esc(it.assignment)} ↗</a>` : ''}
                </td>
              </tr>`;
            }).join('')).join('')}
          </tbody>
        </table>
      </div>`;
  }

  function renderFullReferenceSheet() {
    const pg = String(state.activeSheetPage || '1');
    return `
      <div class="d8-sheet-nav" role="navigation" aria-label="Reference sheet pages">
        <button type="button" class="btn btn-sm${pg === '1' ? ' active' : ''}" data-d8-sheet-page="1">P1: Python &amp; Prob</button>
        <button type="button" class="btn btn-sm${pg === '2' ? ' active' : ''}" data-d8-sheet-page="2">P2: Inference &amp; Reg</button>
        <button type="button" class="btn btn-sm${pg === '3' ? ' active' : ''}" data-d8-sheet-page="3">P3: Table Reference</button>
        <button type="button" class="btn btn-sm${pg === '4' ? ' active' : ''}" data-d8-sheet-page="4">P4: Predicates &amp; Arrays</button>
      </div>
      <div class="d8-sheet-pages">
        <article class="d8-sheet-page" id="d8-ref-p1">
          <header class="d8-sheet-head"><span>Data C8 Reference Sheet · Page 1</span><span>UC Berkeley, Fall 2026</span></header>
          <div class="d8-sheet-cols">
            <div>
              <section class="d8-sheet-sec">
                <h4>Statements</h4>
                <ul>
                  <li>Statements don't have a value; they perform an action.</li>
                  <li>An assignment statement changes the meaning of the name to the left of the <code>=</code> symbol.</li>
                  <li>The name is bound to the value of the right hand side.</li>
                </ul>
              </section>
              <section class="d8-sheet-sec">
                <h4>Comparisons</h4>
                <ul>
                  <li><code>&lt;</code> and <code>&gt;</code> correspond to “less than” and “greater than”</li>
                  <li><code>&lt;=</code> means “less than or equal to”; <code>&gt;=</code> means “greater than or equal to”</li>
                  <li><code>==</code> means “equal to”; <code>!=</code> means “not equal to”</li>
                  <li>Comparing strings compares alphabetical order (<code>A</code> is smallest, <code>Z</code> is largest)</li>
                </ul>
              </section>
              <section class="d8-sheet-sec">
                <h4>Arrays</h4>
                <ul>
                  <li>Sequences of the same type; arithmetic and comparisons apply elementwise:</li>
                </ul>
                <pre class="d8-sheet-code">make_array(1, 2, 3) &gt; 2
# array([False, False, True])

make_array(1, 2) * make_array(2, 3)
# array([2, 6])</pre>
              </section>
              <section class="d8-sheet-sec">
                <h4>Defining a Function</h4>
                <pre class="d8-sheet-code">def function(arg1, arg2, ...):
    # Body can contain any code</pre>
                <p>Note: Many functions <code>return</code> a value.</p>
              </section>
              <section class="d8-sheet-sec">
                <h4><code>for</code> Statements</h4>
                <ul>
                  <li>The body is executed for every item in a sequence.</li>
                  <li>The body can have multiple lines (assign, sample, etc.).</li>
                </ul>
              </section>
              <section class="d8-sheet-sec">
                <h4>Conditional Statements</h4>
                <pre class="d8-sheet-code">if &lt;if expression&gt;:
    &lt;if body&gt;
elif &lt;elif expression 0&gt;:
    &lt;elif body 0&gt;
else:
    &lt;else body&gt;</pre>
              </section>
            </div>
            <div>
              <section class="d8-sheet-sec">
                <h4>Simulating a Statistic</h4>
                <ul>
                  <li>Define a function to simulate one value of the statistic.</li>
                  <li>Create an empty collection array.</li>
                  <li>For each repetition: call the function to simulate one value and append it to the collection array.</li>
                </ul>
              </section>
              <section class="d8-sheet-sec">
                <h4>Histograms</h4>
                <ul>
                  <li>The area of each bar is the percent of entries in the bin; total area is <code>100%</code>.</li>
                  <li>Bins include their left endpoint and exclude their right endpoint, except the rightmost bin which includes both endpoints.</li>
                </ul>
              </section>
              <section class="d8-sheet-sec">
                <h4>Finding Probabilities</h4>
                <div class="d8-formula">P(event happens) = 1 − P(event does not happen)</div>
                <div class="d8-formula">P(both) = P(first) × P(second | first)</div>
                <div class="d8-formula">P(first way or second way) = P(first way) + P(second way) &nbsp;(disjoint)</div>
              </section>
              <section class="d8-sheet-sec">
                <h4>Total Variation Distance (TVD)</h4>
                <p>A test statistic between two categorical distributions:</p>
                <ul>
                  <li>For each category, find the difference between the proportions.</li>
                  <li>Take the absolute value of each difference, sum them all, and divide by <code>2</code>.</li>
                </ul>
              </section>
              <section class="d8-sheet-sec">
                <h4>p-values</h4>
                <p>The <em>observed significance level</em> (or <em>p-value</em>) is the chance, calculated under the null hypothesis, that the test statistic is equal to the observed value or more in the direction of the alternative.</p>
              </section>
            </div>
          </div>
        </article>

        <article class="d8-sheet-page" id="d8-ref-p2">
          <header class="d8-sheet-head"><span>Data C8 Reference Sheet · Page 2</span><span>Statistics, CLT, Regression &amp; Bayes</span></header>
          <div class="d8-sheet-cols">
            <div>
              <section class="d8-sheet-sec">
                <h4>Law of Large Numbers</h4>
                <p>If a chance experiment is repeated independently and under identical conditions, in the long run the proportion of times an event occurs gets closer and closer to its theoretical probability.</p>
              </section>
              <section class="d8-sheet-sec">
                <h4>Standard Units</h4>
                <ul>
                  <li>Deviation from Average = <code>value − average</code></li>
                  <li>Standard Deviation (SD): Root Mean Square Deviation from Average (measures roughly how far values are from average)</li>
                  <li>Standard Units Formula: <code>(value − average) / SD</code> (“how many SDs above average”)</li>
                </ul>
              </section>
              <section class="d8-sheet-sec">
                <h4>Percent of data within <em>k</em> SDs of the Mean</h4>
                <div class="d8-sheet-table-wrap">
                  <table class="d8-sheet-table">
                    <thead><tr><th>Range</th><th>Chebyshev</th><th>Normal Distribution</th></tr></thead>
                    <tbody>
                      <tr><td>mean ± 1 SD</td><td>≥ 0%</td><td>≈ 68%</td></tr>
                      <tr><td>mean ± 2 SDs</td><td>≥ 75%</td><td>≈ 95%</td></tr>
                      <tr><td>mean ± 3 SDs</td><td>≥ 88.8…%</td><td>≈ 99.73%</td></tr>
                    </tbody>
                  </table>
                </div>
              </section>
              <section class="d8-sheet-sec">
                <h4>Central Limit Theorem</h4>
                <p>The probability distribution of the sum or average of a large random sample drawn with replacement will be roughly normal, regardless of the population distribution.</p>
              </section>
            </div>
            <div>
              <section class="d8-sheet-sec">
                <h4>SD of Sample Means</h4>
                <div class="d8-formula">(population SD) / √(sample size)</div>
              </section>
              <section class="d8-sheet-sec">
                <h4>Confidence Interval Width (95% CI under CLT)</h4>
                <div class="d8-formula">2 × (2 SD<sub>sample means</sub>) = 2 × (2 SD<sub>pop</sub> / √(sample size))</div>
              </section>
              <section class="d8-sheet-sec">
                <h4>The Regression Line</h4>
                <p>The correlation coefficient (<code>r</code>) is the average of the product of <code>x</code> in standard units and <code>y</code> in standard units.</p>
                <div class="d8-formula">slope = r · (SD of y) / (SD of x)<br>intercept = mean of y − slope · mean of x</div>
              </section>
              <section class="d8-sheet-sec">
                <h4>Distance Formula</h4>
                <div class="d8-formula">D = √((x<sub>0</sub> − x<sub>1</sub>)² + (y<sub>0</sub> − y<sub>1</sub>)²)</div>
              </section>
              <section class="d8-sheet-sec">
                <h4>Bayes’ Rule</h4>
                <div class="d8-formula">P[A | B] = P[A and B] / P[B] = (P[A] × P[B | A]) / P[B]</div>
                <p><code>P[A | B]</code> = posterior probability, <code>P[A]</code> = prior probability, <code>P[B | A]</code> = likelihood (“probability of B given A”).</p>
              </section>
            </div>
          </div>
        </article>

        <article class="d8-sheet-page" id="d8-ref-p3">
          <header class="d8-sheet-head"><span>Data C8 Reference Sheet · Page 3</span><span>Table Reference</span></header>
          <div class="d8-sheet-table-wrap">
            <table class="d8-sheet-table">
              <thead><tr><th>Name</th><th>Input</th><th>Output</th></tr></thead>
              <tbody>
                <tr><td><code>Table()</code></td><td>None</td><td>Table: an empty table</td></tr>
                <tr><td><code>tbl.num_rows</code></td><td>None</td><td><code>int</code>: number of rows in the table</td></tr>
                <tr><td><code>tbl.num_columns</code></td><td>None</td><td><code>int</code>: number of columns in the table</td></tr>
                <tr><td><code>tbl.show(n)</code></td><td>(Optional) <code>int</code>: rows to display</td><td>None: displays first <code>n</code> rows</td></tr>
                <tr class="d8-sheet-group"><td colspan="3">Column Operations</td></tr>
                <tr><td><code>tbl.column(column)</code></td><td><code>str</code> or <code>int</code>: column name or index</td><td><code>array</code>: values in that column</td></tr>
                <tr><td><code>tbl.with_columns(name, values)</code><br><code>tbl.with_columns(n1, v1, n2, v2, ...)</code></td><td>1. <code>str</code>: new column name<br>2. <code>array</code>: values in that column</td><td>Table: copy with the new columns added</td></tr>
                <tr><td><code>tbl.select(col1, col2, ...)</code></td><td><code>str</code> or <code>int</code>: column name(s) or index(es)</td><td>Table with only the selected columns</td></tr>
                <tr><td><code>tbl.drop(col1, col2, ...)</code></td><td><code>str</code> or <code>int</code>: column name(s) or index(es)</td><td>Table without the listed columns</td></tr>
                <tr><td><code>tbl.relabeled(old_label, new_label)</code></td><td>1. <code>str</code>: old column name · 2. <code>str</code>: new name</td><td>Table: a new table with renamed column</td></tr>
                <tr class="d8-sheet-group"><td colspan="3">Row Operations</td></tr>
                <tr><td><code>tbl.where(column, predicate)</code></td><td>1. <code>str</code> or <code>int</code>: column<br>2. <code>are.&lt;fn&gt;</code> predicate</td><td>Table: copy with rows where predicate is true</td></tr>
                <tr><td><code>tbl.take(row_indices)</code></td><td><code>array</code> of ints or single <code>int</code> index</td><td>Table: copy with only rows at given indices</td></tr>
                <tr><td><code>tbl.sort(column)</code></td><td>1. <code>str</code> or <code>int</code>: column<br>2. (Optional) <code>bool</code>: <code>descending=False</code></td><td>Table: copy with column sorted</td></tr>
                <tr><td><code>tbl.row(row_index)</code></td><td><code>int</code>: row index</td><td><code>Row</code> object with values and labels</td></tr>
                <tr><td><code>tbl.sample(k)</code><br><code>tbl.sample(k, with_replacement)</code></td><td>1. (Optional) <code>int</code>: sample size<br>2. (Optional) <code>bool</code>: default <code>with_replacement=True</code></td><td>Table: a new table with <code>k</code> rows</td></tr>
                <tr class="d8-sheet-group"><td colspan="3">Data Manipulation</td></tr>
                <tr><td><code>tbl.apply(fn)</code><br><code>tbl.apply(fn, col1, col2, ...)</code></td><td>1. <code>fn</code>: function to apply<br>2. (Optional) columns; if omitted, <code>fn</code> takes a <code>Row</code></td><td><code>array</code>: element for each row after applying <code>fn</code></td></tr>
                <tr><td><code>tbl.group(column_or_columns, collect)</code></td><td>1. <code>str</code>/<code>int</code> or array: grouping column(s)<br>2. (Optional) aggregate function (default count)</td><td>Table with one row per group</td></tr>
                <tr><td><code>tbl.pivot(col1, col2)</code><br><code>tbl.pivot(col1, col2, values, collect)</code></td><td>1. <code>col1</code>: pivot columns · 2. <code>col2</code>: pivot rows<br>3. (Optional) values col · 4. (Optional) collect fn</td><td>Table reshaped with <code>col1</code> as columns and <code>col2</code> as rows</td></tr>
                <tr><td><code>tblA.join(colA, tblB, colB)</code><br><code>tblA.join(colA, tblB)</code></td><td>1. <code>colA</code> in <code>tblA</code> · 2. <code>tblB</code><br>3. (Optional) <code>colB</code> name in <code>tblB</code> if different</td><td>Table of matched rows from <code>tblA</code> and <code>tblB</code></td></tr>
                <tr><td><code>tbl.bin(column)</code><br><code>tbl.bin(column, bins)</code></td><td>1. <code>str</code>/<code>int</code>: column<br>2. (Optional) array of bin bounds or <code>int</code> bin count</td><td>Table listing bin boundaries and counts</td></tr>
                <tr class="d8-sheet-group"><td colspan="3">Visualization</td></tr>
                <tr><td><code>tbl.scatter(x, y)</code><br><code>tbl.scatter(x, y, fit_line)</code></td><td>1. <code>x</code> column · 2. <code>y</code> column<br>3. (Optional) <code>fit_line=False</code></td><td>None: draws a scatter plot</td></tr>
                <tr><td><code>tbl.plot(x)</code> / <code>tbl.plot(x, y)</code></td><td>1. <code>x</code> column · 2. (Optional) <code>y</code> column</td><td>None: draws a line plot</td></tr>
                <tr><td><code>tbl.barh(categories)</code><br><code>tbl.barh(categories, values)</code></td><td>1. categories column · 2. (Optional) values column</td><td>None: draws a horizontal bar chart</td></tr>
                <tr><td><code>tbl.hist(column, unit, bins, group)</code></td><td>1. values column · 2. (Optional) <code>unit</code><br>3. (Optional) <code>bins</code> · 4. (Optional) <code>group</code></td><td>None: draws a histogram</td></tr>
              </tbody>
            </table>
          </div>
        </article>

        <article class="d8-sheet-page" id="d8-ref-p4">
          <header class="d8-sheet-head"><span>Data C8 Reference Sheet · Page 4</span><span>Predicates, Arrays &amp; Misc Functions</span></header>
          <section class="d8-sheet-sec">
            <h4><code>Table.where</code> Predicates</h4>
            <p>Any predicate can be negated with <code>not_</code>, e.g. <code>are.not_equal_to(x)</code>. Histogram bounds language follows <code>.between</code>, <code>.between_or_equal_to</code>, and <code>.strictly_between</code>.</p>
            <div class="d8-sheet-table-wrap">
              <table class="d8-sheet-table">
                <thead><tr><th>Name</th><th>Description</th></tr></thead>
                <tbody>
                  <tr><td><code>are.equal_to(x)</code></td><td>Equal to <code>x</code></td></tr>
                  <tr><td><code>are.above(x)</code></td><td>Greater than <code>x</code></td></tr>
                  <tr><td><code>are.above_or_equal_to(x)</code></td><td>Greater than or equal to <code>x</code></td></tr>
                  <tr><td><code>are.below(x)</code></td><td>Less than <code>x</code></td></tr>
                  <tr><td><code>are.below_or_equal_to(x)</code></td><td>Less than or equal to <code>x</code></td></tr>
                  <tr><td><code>are.between(x, y)</code></td><td>Greater than or equal to <code>x</code> and less than <code>y</code></td></tr>
                  <tr><td><code>are.between_or_equal_to(x, y)</code></td><td>Greater than or equal to <code>x</code> and less than or equal to <code>y</code></td></tr>
                  <tr><td><code>are.strictly_between(x, y)</code></td><td>Greater than <code>x</code> and less than <code>y</code></td></tr>
                  <tr><td><code>are.contained_in(A)</code></td><td>Is substring of <code>A</code> (if str) or element of <code>A</code> (if array)</td></tr>
                  <tr><td><code>are.containing(S)</code></td><td>Contains the string <code>S</code></td></tr>
                </tbody>
              </table>
            </div>
          </section>
          <section class="d8-sheet-sec">
            <h4><code>array</code> Reference</h4>
            <div class="d8-sheet-table-wrap">
              <table class="d8-sheet-table">
                <thead><tr><th>Name</th><th>Description</th></tr></thead>
                <tbody>
                  <tr><td><code>make_array(val1, val2, ...)</code></td><td>Makes an array with the values passed in</td></tr>
                  <tr><td><code>np.array(obj)</code></td><td>Converts object of another type (e.g., Row object) into a numpy array</td></tr>
                  <tr><td><code>array.item(index)</code></td><td>Returns element at index (0-based)</td></tr>
                  <tr><td><code>max(array)</code> / <code>min(array)</code></td><td>Maximum / minimum value of an array</td></tr>
                  <tr><td><code>sum(array)</code> / <code>len(array)</code></td><td>Sum / number of elements of an array</td></tr>
                  <tr><td><code>percentile(p, array)</code></td><td>Returns the <em>p</em>th percentile of <code>array</code> (note: <strong>not</strong> <code>np.percentile</code>)</td></tr>
                  <tr><td><code>abs(n)</code>, <code>np.abs(array)</code></td><td>Absolute value of a number or elementwise for an array</td></tr>
                  <tr><td><code>np.round(n, decimals)</code> / <code>np.round(array, decimals)</code></td><td>Rounds to nearest integer or given <code>decimals</code> (negative rounds tens/hundreds/…)</td></tr>
                  <tr><td><code>np.mean(array)</code>, <code>np.average(array)</code></td><td>Returns the mean value of an array</td></tr>
                  <tr><td><code>np.std(array)</code></td><td>Returns the standard deviation of an array</td></tr>
                  <tr><td><code>np.diff(array)</code></td><td>Array of length <code>len(array) - 1</code> with differences <code>a[i+1] - a[i]</code></td></tr>
                  <tr><td><code>np.sqrt(n)</code>, <code>np.sqrt(array)</code></td><td>Square root (scalar or elementwise)</td></tr>
                  <tr><td><code>np.arange(start, stop, step)</code> / <code>np.arange(start, stop)</code> / <code>np.arange(stop)</code></td><td>Array from <code>start</code> (inclusive) to <code>stop</code> (exclusive) with <code>step</code> (defaults: <code>start=0, step=1</code>)</td></tr>
                  <tr><td><code>np.random.choice(array, n, replace=...)</code></td><td>Randomly draws <code>n</code> items (default 1, with replacement; <code>replace=False</code> for without replacement)</td></tr>
                  <tr><td><code>np.count_nonzero(array)</code></td><td>Number of non-zero (or <code>True</code>) elements</td></tr>
                  <tr><td><code>np.append(array, item)</code></td><td>Copy with single <code>item</code> appended or extended by <code>item</code> array</td></tr>
                </tbody>
              </table>
            </div>
          </section>
          <section class="d8-sheet-sec">
            <h4>Miscellaneous Functions</h4>
            <div class="d8-sheet-table-wrap">
              <table class="d8-sheet-table">
                <thead><tr><th>Name</th><th>Input</th><th>Output</th></tr></thead>
                <tbody>
                  <tr><td><code>sample_proportions(n, proportions)</code></td><td>1. <code>int</code>: sample size · 2. <code>array</code>: proportions summing to 1</td><td><code>array</code> of sampled proportions summing to 1</td></tr>
                  <tr><td><code>minimize(function)</code></td><td><code>function</code>: function to minimize</td><td><code>array</code> of arguments minimizing the function</td></tr>
                </tbody>
              </table>
            </div>
          </section>
        </article>
      </div>`;
  }

  function renderReference() {
    const hasQuery = Boolean(state.query.trim());
    const showSheet = state.refView === 'sheet' && !hasQuery;
    const pdfHref = 'assets/reference/Data_C8_Fall_2026_Reference_Sheet.pdf';
    const sections = showSheet ? [] : (R.PYTHON_REFERENCE || []).map((sec) => {
      const items = sec.items.filter((it) => queryMatch(`${sec.section} ${it.sig} ${it.desc}`));
      return items.length ? { section: sec.section, items } : null;
    }).filter(Boolean);
    return `
      <div class="d8-info-bar">
        <span>Data C8 Fall 2026 Reference Sheet (all 4 pages) &amp; searchable <code>datascience</code> lookup.</span>
        <div class="d8-ch-btns">
          <button type="button" class="btn btn-sm d8-ref-toggle${showSheet ? ' active' : ''}" data-d8-refview="sheet" aria-pressed="${showSheet}">Full 4-Page Sheet</button>
          <button type="button" class="btn btn-sm d8-ref-toggle${!showSheet ? ' active' : ''}" data-d8-refview="text" aria-pressed="${!showSheet}">Searchable Quick Reference</button>
          <a class="btn btn-sm btn-primary" href="${pdfHref}" target="_blank" rel="noopener">Open Official PDF ↗</a>
        </div>
      </div>
      ${showSheet ? renderFullReferenceSheet() : `
        <div class="d8-ref-grid">
          ${sections.map((sec) => `
            <section class="d8-ref-card">
              <h3>${esc(sec.section)}</h3>
              <ul>
                ${sec.items.map((it) => `<li><code>${esc(it.sig)}</code><span>${esc(it.desc)}</span></li>`).join('')}
              </ul>
            </section>
          `).join('') || '<p class="d8-empty">No reference entries match your search.</p>'}
        </div>
      `}`;
  }

  function renderGuidesAndExams() {
    const resources = (R.STUDY_RESOURCES || []).filter((sr) => queryMatch(`${sr.group} ${sr.title}`));
    const pdfs = (R.PAST_EXAM_PDFS || []).filter((row) => queryMatch(row.semester));
    return `
      <div class="d8-info-bar">
        <span>Official FA26 Supplementary Notes, Table Visualizers, Animations &amp; Past Exam PDFs.</span>
      </div>
      <div class="d8-grid">
        ${resources.map((sr) => `
          <article class="d8-card">
            <div class="d8-card-top"><span class="d8-badge">${esc(sr.group)}</span></div>
            <h3><a href="${esc(sr.url)}" target="_blank" rel="noopener">${esc(sr.title)} ↗</a></h3>
            <div class="d8-actions">
              <a class="btn btn-sm" href="${esc(sr.url)}" target="_blank" rel="noopener">Open Resource ↗</a>
              ${sr.topicIds && sr.topicIds.length ? `<button class="btn btn-sm btn-primary" data-d8-practice="${esc(sr.topicIds.join(','))}">Practice Topic →</button>` : ''}
            </div>
          </article>
        `).join('')}
      </div>
      <h3 class="d8-subhead">Past Data 8 Exam PDFs (data8.org/fa26/resources)</h3>
      <div class="d8-table-wrap">
        <table class="d8-sched-table">
          <thead><tr><th>Semester</th><th>Midterm(s)</th><th>Final</th></tr></thead>
          <tbody>
            ${pdfs.map((row) => `
              <tr>
                <td><strong>${esc(row.semester)}</strong></td>
                <td>${(row.midterm || []).map((m) => `<a href="${esc(m.url)}" target="_blank" rel="noopener">${esc(m.label)}</a> (<a href="${esc(m.solUrl)}" target="_blank" rel="noopener">Sol</a>${m.walkthroughUrl ? ` · <a href="${esc(m.walkthroughUrl)}" target="_blank" rel="noopener">Walkthrough</a>` : ''})`).join('<br>')}</td>
                <td>${row.final ? `<a href="${esc(row.final.url)}" target="_blank" rel="noopener">Final</a> (<a href="${esc(row.final.solUrl)}" target="_blank" rel="noopener">Sol</a>${row.final.walkthroughUrl ? ` · <a href="${esc(row.final.walkthroughUrl)}" target="_blank" rel="noopener">Walkthrough</a>` : ''})` : '—'}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>`;
  }

  function renderBody() {
    if (!modalEl) return;
    const body = modalEl.querySelector('.d8-hub-body');
    const tabs = [
      { id: 'discussions', label: 'Discussions (1–14)' },
      { id: 'textbook', label: 'Textbook (Ch 1–18)' },
      { id: 'schedule', label: 'FA26 Schedule' },
      { id: 'reference', label: 'Python Reference' },
      { id: 'guides', label: 'Study Guides & PDFs' },
    ];
    modalEl.querySelector('.d8-tabs').innerHTML = tabs.map((t) =>
      `<button class="d8-tab" role="tab" aria-selected="${state.tab === t.id}" data-d8-tab="${t.id}">${t.label}</button>`
    ).join('');
    modalEl.querySelectorAll('[data-d8-scope]').forEach((b) => {
      b.setAttribute('aria-pressed', String(b.dataset.d8Scope === state.scope));
    });
    if (state.tab === 'discussions') body.innerHTML = renderDiscussions();
    else if (state.tab === 'textbook') body.innerHTML = renderTextbook();
    else if (state.tab === 'schedule') body.innerHTML = renderSchedule();
    else if (state.tab === 'reference') body.innerHTML = renderReference();
    else body.innerHTML = renderGuidesAndExams();
  }

  function close() {
    if (!modalEl) return;
    modalEl.remove();
    modalEl = null;
    document.body.classList.remove('d8-modal-open');
    document.removeEventListener('keydown', onEsc);
  }

  function onEsc(e) {
    if (e.key === 'Escape') close();
  }

  function open(tab = 'discussions', opts = {}) {
    state.tab = tab;
    if (opts.chapter) state.openChapter = String(opts.chapter);
    if (opts.query !== undefined) state.query = String(opts.query);
    if (!modalEl) {
      modalEl = document.createElement('div');
      modalEl.className = 'modal-backdrop d8-backdrop';
      modalEl.innerHTML = `
        <div class="modal d8-hub" role="dialog" aria-modal="true" aria-labelledby="d8-hub-title">
          <div class="d8-hub-top">
            <div>
              <h2 id="d8-hub-title">Data 8 Fall 2026 · Textbook, Discussions &amp; Reference</h2>
              <p class="d8-hub-sub">Official course materials from <code>data8.org/fa26</code> &amp; <code>inferentialthinking.com</code></p>
            </div>
            <button type="button" class="d8-close-btn" data-d8-close aria-label="Close">×</button>
          </div>
          <div class="d8-controls">
            <div class="d8-tabs" role="tablist"></div>
            <div class="d8-filters">
              <input type="search" class="d8-search" id="d8-search" placeholder="Filter chapters, topics, methods..." value="${esc(state.query)}" aria-label="Search resources">
              <div class="d8-scopes" role="group" aria-label="Exam scope">
                <button class="btn btn-sm" data-d8-scope="all" aria-pressed="true">All</button>
                <button class="btn btn-sm" data-d8-scope="mt1" aria-pressed="false">MT1</button>
                <button class="btn btn-sm" data-d8-scope="mt2" aria-pressed="false">MT2</button>
                <button class="btn btn-sm" data-d8-scope="final" aria-pressed="false">Final</button>
              </div>
            </div>
          </div>
          <div class="d8-hub-body"></div>
        </div>`;

      modalEl.addEventListener('click', (e) => {
        if (e.target === modalEl || e.target.closest('[data-d8-close]')) { close(); return; }
        const tabBtn = e.target.closest('[data-d8-tab]');
        if (tabBtn) {
          state.tab = tabBtn.dataset.d8Tab;
          const bodyEl = modalEl.querySelector('.d8-hub-body');
          if (bodyEl) bodyEl.scrollTop = 0;
          renderBody();
          return;
        }
        const scBtn = e.target.closest('[data-d8-scope]');
        if (scBtn) { state.scope = scBtn.dataset.d8Scope; renderBody(); return; }
        const refBtn = e.target.closest('[data-d8-refview]');
        if (refBtn) {
          state.refView = refBtn.dataset.d8Refview;
          if (state.refView === 'sheet' && state.query.trim()) {
            state.query = '';
            const searchInput = modalEl.querySelector('#d8-search');
            if (searchInput) searchInput.value = '';
          }
          const bodyEl = modalEl.querySelector('.d8-hub-body');
          if (bodyEl) bodyEl.scrollTop = 0;
          renderBody();
          return;
        }
        const pageBtn = e.target.closest('[data-d8-sheet-page]');
        if (pageBtn) {
          state.activeSheetPage = pageBtn.dataset.d8SheetPage;
          modalEl.querySelectorAll('[data-d8-sheet-page]').forEach((b) => {
            b.classList.toggle('active', b.dataset.d8SheetPage === state.activeSheetPage);
          });
          const targetPage = modalEl.querySelector(`#d8-ref-p${state.activeSheetPage}`);
          if (targetPage) targetPage.scrollIntoView({ behavior: 'smooth', block: 'start' });
          return;
        }
        const chBtn = e.target.closest('[data-d8-toggle-ch]');
        if (chBtn) {
          const num = chBtn.dataset.d8ToggleCh;
          state.openChapter = state.openChapter === num ? null : num;
          renderBody();
          return;
        }
        const prBtn = e.target.closest('[data-d8-practice]');
        if (prBtn) {
          const raw = prBtn.dataset.d8Practice;
          const topics = raw === 'ALL' ? null : raw.split(',').filter(Boolean);
          const onlyTb = prBtn.dataset.d8Tb === '1';
          close();
          if (window.DATA8_APP && window.DATA8_APP.startTopicPractice) {
            window.DATA8_APP.startTopicPractice(topics, onlyTb);
          }
        }
      });

      modalEl.addEventListener('input', (e) => {
        if (e.target.id === 'd8-search') {
          state.query = e.target.value;
          renderBody();
        }
      });

      document.addEventListener('keydown', onEsc);
      document.body.appendChild(modalEl);
    }
    document.body.classList.add('d8-modal-open');
    renderBody();
    if (tab === 'textbook' && opts.chapter) {
      const chEl = modalEl.querySelector(`#d8-ch-${CSS.escape(String(opts.chapter))}`);
      if (chEl) chEl.scrollIntoView({ behavior: 'auto', block: 'start' });
    }
  }

  function problemResourcesHTML(topicIds) {
    if (!R.resourcesForTopics) return '';
    const { chapters, discussions, guides } = R.resourcesForTopics(topicIds);
    if (!chapters.length && !discussions.length) return '';
    return `
      <details class="d8-prob-res">
        <summary>${ICON_BOOK}FA26 Textbook &amp; Discussion Resources (${chapters.length} chapters · ${discussions.length} discussions)</summary>
        <div class="d8-prob-res-body">
          ${chapters.length ? `<div class="d8-prob-row"><strong>Textbook:</strong> ${chapters.map((ch) =>
            `<span class="d8-prob-chip"><a href="${esc(ch.url)}" target="_blank" rel="noopener">Ch ${esc(ch.num)}: ${esc(ch.title)} ↗</a> <button type="button" class="d8-mini-btn" data-d8-open="textbook" data-d8-ch="${esc(ch.num)}">Notes</button></span>`
          ).join(' ')}</div>` : ''}
          ${discussions.length ? `<div class="d8-prob-row"><strong>Discussions:</strong> ${discussions.map((d) =>
            `<span class="d8-prob-chip"><a href="${esc(d.pageUrl)}" target="_blank" rel="noopener">Disc ${d.num}: ${esc(d.title)}</a> (<a href="${esc(d.blankUrl)}" target="_blank" rel="noopener">Sheet</a>${d.solutionsUrl ? ` · <a href="${esc(d.solutionsUrl)}" target="_blank" rel="noopener">Sol</a>` : ''})</span>`
          ).join(' ')}</div>` : ''}
          ${guides.length ? `<div class="d8-prob-row"><strong>Guides:</strong> ${guides.slice(0, 3).map((g) =>
            `<a class="d8-prob-chip" href="${esc(g.url)}" target="_blank" rel="noopener">${esc(g.title)} ↗</a>`
          ).join(' ')}</div>` : ''}
        </div>
      </details>`;
  }

  // Global delegated click listener for data-d8-open triggers anywhere in the app
  document.addEventListener('click', (e) => {
    const trigger = e.target.closest('[data-d8-open]');
    if (!trigger) return;
    e.preventDefault();
    const target = trigger.dataset.d8Open;
    const ch = trigger.dataset.d8Ch;
    if (target === 'reference') open('reference');
    else if (target === 'textbook') open('textbook', ch ? { chapter: ch } : {});
    else if (target === 'schedule') open('schedule');
    else open('discussions');
  });

  function handleHash() {
    const h = window.location.hash;
    if (h === '#resources') open('discussions');
    else if (h === '#reference') open('reference');
    else if (h === '#textbook') open('textbook');
    else if (h === '#progress' && window.DATA8_APP && window.DATA8_APP.openProgress) {
      window.DATA8_APP.openProgress();
    }
  }

  window.addEventListener('hashchange', handleHash);

  function ensureRefFab() {
    if (!document.body || document.querySelector('.d8-ref-fab')) return;
    const fab = document.createElement('button');
    fab.type = 'button';
    fab.className = 'd8-ref-fab';
    fab.dataset.d8Open = 'reference';
    fab.title = 'Open Data C8 Fall 2026 Reference Sheet (Alt+R)';
    fab.setAttribute('aria-label', 'Open Data C8 Fall 2026 Reference Sheet');
    fab.innerHTML = `${ICON_DOC}<span>Reference Sheet</span>`;
    document.body.appendChild(fab);
  }

  document.addEventListener('keydown', (e) => {
    if (e.altKey && !e.ctrlKey && !e.metaKey && e.key && e.key.toLowerCase() === 'r') {
      e.preventDefault();
      if (modalEl && state.tab === 'reference') close();
      else open('reference');
    }
  });

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', ensureRefFab);
  else ensureRefFab();

  return { open, close, problemResourcesHTML, handleHash };
})();
