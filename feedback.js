// Local Data 8 support & feedback modal (no external telemetry or backend required).
window.CS61A_FEEDBACK = (function () {
  'use strict';

  function open({ onClose } = {}) {
    const back = document.activeElement;
    const wrap = document.createElement('div');
    wrap.className = 'modal-backdrop';
    wrap.innerHTML = `
      <div class="modal fb-modal" role="dialog" aria-modal="true" aria-labelledby="fb-title">
        <div class="fb-head">
          <h2 id="fb-title">Data 8 Fall 2026 · Help &amp; Links</h2>
          <button class="btn-icon fb-x" data-close aria-label="Close">×</button>
        </div>
        <p class="fb-sub">All progress on this site is saved locally in your browser. Use the official Fall 2026 course channels below for course questions or official tool feedback:</p>
        <div class="d8-fb-links">
          <a class="btn btn-primary" href="https://data8.org/fa26/" target="_blank" rel="noopener noreferrer">Data 8 Fall 2026 Home ↗</a>
          <a class="btn btn-ghost" href="https://edstem.org/us/courses/102302/discussion" target="_blank" rel="noopener noreferrer">Ed Discussion Forum ↗</a>
          <a class="btn btn-ghost" href="https://oh.data8.org/" target="_blank" rel="noopener noreferrer">Office Hours Queue ↗</a>
          <a class="btn btn-ghost" href="https://inferentialthinking.com/" target="_blank" rel="noopener noreferrer">Inferential Thinking Textbook ↗</a>
          <a class="btn btn-ghost" href="https://docs.google.com/forms/d/e/1FAIpQLSePNu7yd_iscwKL2LLSTtEItMI4iGr_8bHotFG1WjKA3qMMDw/viewform?usp=publish-editor" target="_blank" rel="noopener noreferrer">JupyTutor Feedback Form ↗</a>
          <a class="btn btn-ghost" href="https://docs.google.com/forms/d/e/1FAIpQLSdTGPDMUEOe227I7tVZMw_R2JuPNo4mQ-4uiU27N2p83QuJiw/viewform" target="_blank" rel="noopener noreferrer">OATutor Feedback Form ↗</a>
        </div>
        <div class="modal-actions" style="margin-top:16px">
          <button class="btn btn-primary" data-close>Done</button>
        </div>
      </div>`;

    const finish = () => {
      wrap.remove();
      document.removeEventListener('keydown', onKey);
      if (back && back.isConnected) back.focus({ preventScroll: true });
      if (onClose) onClose(false);
    };
    const onKey = (e) => { if (e.key === 'Escape') finish(); };
    document.addEventListener('keydown', onKey);
    wrap.addEventListener('click', (e) => {
      if (e.target === wrap || e.target.closest('[data-close]')) finish();
    });
    document.body.appendChild(wrap);
    wrap.querySelector('[data-close]').focus();
  }

  return { open, autoAllowed: () => false, isOpen: () => false };
})();
