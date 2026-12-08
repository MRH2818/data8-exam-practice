window.EXPORTER = (function () {
  function importJSON() {
    return new Promise((resolve, reject) => {
      const input = document.createElement('input');
      input.type = 'file';
      input.accept = '.json,application/json';

      input.onchange = async (event) => {
        const file = event.target.files?.[0];
        if (!file) {
          reject(new Error('No file selected'));
          return;
        }
        try {
          const text = await file.text();
          resolve(JSON.parse(text));
        } catch (err) {
          reject(new Error(`Invalid JSON file: ${err.message}`));
        }
      };

      input.oncancel = () => reject(new Error('File selection canceled'));
      input.click();
    });
  }

  function downloadJSON(data, filename = 'data8-practice-progress.json') {
    const jsonString = JSON.stringify(data, null, 2);
    const blob = new Blob([jsonString], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  }

  function exportProgress() {
    const data = {};
    for (const [key, value] of Object.entries(localStorage)) {
      if (key.startsWith('data8-practice:')) data[key] = value;
    }
    downloadJSON(data, 'data8-practice-progress.json');
  }

  async function importProgress() {
    try {
      const data = await importJSON();
      if (!data || typeof data !== 'object') return;
      for (const [key, value] of Object.entries(data)) {
        if (typeof value === 'string') localStorage.setItem(key, value);
      }
      window.location.reload();
    } catch (_) {}
  }

  return { exportProgress, importProgress };
})();
