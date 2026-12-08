// Prepares Data 8 Python code for Python Tutor and detects Table Tutor relevance.
window.CS61A_TUTOR = (function () {
  function build(pid, code) {
    return String(code || '').replace(/\s+$/, '') + '\n';
  }
  function usesTables(code) {
    return /\b(Table|where|group|pivot|join|select|with_column|sort|apply)\b/.test(String(code || ''));
  }
  return { build, usesTables };
})();
