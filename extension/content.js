// Content Script injected into Coursera pages

let floatingBtn = null;

// Insert floating button UI
function createFloatingButton() {
  if (floatingBtn) return;
  
  floatingBtn = document.createElement('div');
  floatingBtn.className = 'smarttext-floating-btn';
  floatingBtn.innerHTML = '⚡ Clean & Copy';
  
  floatingBtn.addEventListener('click', () => {
    const selectedText = window.getSelection().toString();
    if (selectedText && window.cleanTextRaw) {
      const cleaned = window.cleanTextRaw(selectedText);
      
      // Robust copy to clipboard
      try {
        navigator.clipboard.writeText(cleaned).then(() => showSuccess())
        .catch(() => fallbackCopy(cleaned));
      } catch (e) {
        fallbackCopy(cleaned);
      }
      
      function showSuccess() {
        const origText = floatingBtn.innerHTML;
        floatingBtn.innerHTML = '✅ Copied!';
        setTimeout(() => {
          floatingBtn.innerHTML = origText;
          hideFloatingButton();
        }, 1500);
      }
      
      function fallbackCopy(text) {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.style.position = 'fixed';
        document.body.appendChild(ta);
        ta.focus();
        ta.select();
        try {
          document.execCommand('copy');
          showSuccess();
        } catch (err) {
          console.error('Fallback copy failed', err);
        }
        document.body.removeChild(ta);
      }
    } else {
      console.error('cleanTextRaw not found, extension utils failed to load');
    }
  });

  document.body.appendChild(floatingBtn);
}

function showFloatingButton(x, y) {
  if (!floatingBtn) createFloatingButton();
  floatingBtn.style.display = 'flex';
  floatingBtn.style.left = `${x}px`;
  floatingBtn.style.top = `${y - 40}px`; // Above cursor slightly
}

function hideFloatingButton() {
  if (floatingBtn) {
    floatingBtn.style.display = 'none';
  }
}

// Listen for text selection
document.addEventListener('mouseup', (e) => {
  const selection = window.getSelection();
  const text = selection.toString().trim();
  
  if (text.length > 5) {
    showFloatingButton(e.pageX, e.pageY);
  } else {
    // Check if clicked outside
    if (e.target !== floatingBtn) {
      hideFloatingButton();
    }
  }
});

document.addEventListener('mousedown', (e) => {
  if (floatingBtn && e.target !== floatingBtn) {
    hideFloatingButton();
  }
});

// Message listener for context menu interactions
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === "clean_and_copy") {
    const cleaned = window.cleanTextRaw(request.text);
    navigator.clipboard.writeText(cleaned).then(() => {
      // Show mini toast via content script
      showToast("SmartText: Cleaned & Copied!");
    });
  }
  return true;
});

function showToast(msg) {
  const toast = document.createElement('div');
  toast.className = 'smarttext-toast';
  toast.innerText = msg;
  document.body.appendChild(toast);
  
  setTimeout(() => toast.classList.add('show'), 10);
  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => toast.remove(), 300);
  }, 2500);
}
