// Data 8 Fall 2026 Textbook, Discussions, Schedule, Python Reference & Resource Hub UI
window.DATA8_RESOURCES_UI = (function () {
  'use strict';

  const R = window.DATA8_RESOURCES || {};
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  })[c]);

  let modalEl = null;
  let state = { tab: 'discussions', query: '', scope: 'all', openChapter: null };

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
            <article class="d8-ch-card">
              <div class="d8-ch-head">
                <div>
                  <div class="d8-card-top">
                    <span class="d8-badge">Chapter ${esc(ch.num)}</span>
                    <span class="d8-meta">${esc(ch.lectures)}</span>
                    <span class="d8-scope">${esc(ch.scope)}</span>
                  </div>
                  <h3><a href="${esc(ch.url)}" target="_blank" rel="noopener">${esc(ch.title)} ↗</a></h3>
                  <p class="d8-sub">${esc(ch.blurb)}</p>
                </div>
                <div class="d8-ch-btns">
                  ${dig ? `<button class="btn btn-sm" data-d8-toggle-ch="${esc(ch.num)}" aria-expanded="${isOpen}">${isOpen ? 'Hide Local Notes' : '📖 Read Notes &amp; Code'}</button>` : ''}
                  <button class="btn btn-sm btn-primary" data-d8-practice="${esc(ch.topicIds.join(','))}" data-d8-tb="1">Practice Ch ${esc(ch.num)} →</button>
                </div>
              </div>
              <div class="d8-sec-pills">
                ${ch.sections.map((s) => `<a class="d8-sec-pill" href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.num)} ${esc(s.title)} ↗</a>`).join('')}
              </div>
              ${isOpen && dig ? `
                <div class="d8-digest">
                  ${dig.sections.map((s) => `
                    <div class="d8-dig-sec">
                      <h4><a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.num)} ${esc(s.title)} ↗</a></h4>
                      ${(s.summary || []).slice(0, 2).map((p) => `<p>${esc(p)}</p>`).join('')}
                      ${(s.codeExamples || []).slice(0, 1).map((c) => `<pre class="d8-code"><code>${esc(c)}</code></pre>`).join('')}
                    </div>
                  `).join('')}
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

  function renderReference() {
    const sections = (R.PYTHON_REFERENCE || []).map((sec) => {
      const items = sec.items.filter((it) => queryMatch(`${sec.section} ${it.sig} ${it.desc}`));
      return items.length ? { section: sec.section, items } : null;
    }).filter(Boolean);
    return `
      <div class="d8-info-bar">
        <span>Official Data 8 Python &amp; <code>datascience</code> Reference Sheet.</span>
        <div class="d8-ch-btns">
          <a class="btn btn-sm" href="https://data8.org/fa26/reference/" target="_blank" rel="noopener">FA26 Reference Page ↗</a>
          <a class="btn btn-sm btn-primary" href="https://drive.google.com/file/d/1OD3ix5Ffch5vZGaJlDX6KSwc9Dfyov-D/view" target="_blank" rel="noopener">Abbreviated Exam PDF ↗</a>
        </div>
      </div>
      <div class="d8-ref-grid">
        ${sections.map((sec) => `
          <section class="d8-ref-card">
            <h3>${esc(sec.section)}</h3>
            <ul>
              ${sec.items.map((it) => `<li><code>${esc(it.sig)}</code><span>${esc(it.desc)}</span></li>`).join('')}
            </ul>
          </section>
        `).join('') || '<p class="d8-empty">No reference entries match your search.</p>'}
      </div>`;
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
            <button class="btn-icon fb-x" data-d8-close aria-label="Close">×</button>
          </div>
          <div class="d8-controls">
            <div class="d8-tabs" role="tablist"></div>
            <div class="d8-filters">
              <input type="search" class="d8-search" id="d8-search" placeholder="Filter chapters, discussions, methods..." value="${esc(state.query)}" aria-label="Search resources">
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
        if (tabBtn) { state.tab = tabBtn.dataset.d8Tab; renderBody(); return; }
        const scBtn = e.target.closest('[data-d8-scope]');
        if (scBtn) { state.scope = scBtn.dataset.d8Scope; renderBody(); return; }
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
    renderBody();
  }

  function problemResourcesHTML(topicIds) {
    if (!R.resourcesForTopics) return '';
    const { chapters, discussions, guides } = R.resourcesForTopics(topicIds);
    if (!chapters.length && !discussions.length) return '';
    return `
      <details class="d8-prob-res">
        <summary>📖 FA26 Textbook &amp; Discussion Resources (${chapters.length} chapters · ${discussions.length} discussions)</summary>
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

  return { open, close, problemResourcesHTML, handleHash };
})();
