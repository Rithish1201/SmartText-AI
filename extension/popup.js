// Popup interaction

document.addEventListener('DOMContentLoaded', () => {
  const cleanBtn = document.getElementById('cleanBtn');
  const rawTextIn = document.getElementById('rawText');
  const resultDiv = document.getElementById('result');

  cleanBtn.addEventListener('click', () => {
    const text = rawTextIn.value;
    if (!text.trim()) return;

    // cleanTextRaw is available because we load utils.js before popup.js
    const cleaned = window.cleanTextRaw(text);

    // Robust clipboard copy
    try {
      navigator.clipboard.writeText(cleaned).then(showSuccess).catch(() => fallbackCopy(cleaned));
    } catch (e) {
      fallbackCopy(cleaned);
    }

    function showSuccess() {
      rawTextIn.value = ''; // clear
      resultDiv.style.display = 'block';
      setTimeout(() => {
        resultDiv.style.display = 'none';
      }, 2000);
    }

    function fallbackCopy(text) {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand('copy');
        showSuccess();
      } catch (err) {
        console.error('Fallback copy failed', err);
      }
      document.body.removeChild(ta);
    }
  });
});
