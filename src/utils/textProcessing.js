// Keywords to filter out paragraphs containing them
const BLOCKED_KEYWORDS = [
  'academic integrity',
  'coursera',
  'ai assistant is disabled',
  'protected assessment',
  'honor code',
  'plagiarism detection',
  'proctored exam',
  'do not share',
  'not permitted to copy',
  'unauthorized assistance',
  'this content is protected',
  'auto-graded',
];

// Hidden unicode characters regex
const HIDDEN_CHARS_REGEX = /[\u200B-\u200D\u200E\u200F\uFEFF\u00AD\u2060\u2061\u2062\u2063\u2064\u2066-\u2069\u206A-\u206F]/g;

/**
 * Clean text by removing paragraphs with blocked keywords and hidden characters
 */
export function cleanText(inputText, customKeywords = []) {
  if (!inputText || !inputText.trim()) {
    return { cleaned: '', removedCount: 0, hiddenCharsRemoved: 0, removedSections: [] };
  }

  const allKeywords = [...BLOCKED_KEYWORDS, ...customKeywords].map(k => k.toLowerCase());

  // Split into paragraphs
  const paragraphs = inputText.split(/\n\s*\n/);
  const removedSections = [];
  let removedCount = 0;

  const filteredParagraphs = paragraphs.filter(paragraph => {
    const lower = paragraph.toLowerCase();
    const containsBlocked = allKeywords.some(keyword => lower.includes(keyword));
    if (containsBlocked) {
      removedCount++;
      removedSections.push(paragraph.trim());
      return false;
    }
    return true;
  });

  let cleaned = filteredParagraphs.join('\n\n');

  // Count and remove hidden unicode characters
  const hiddenMatches = cleaned.match(HIDDEN_CHARS_REGEX);
  const hiddenCharsRemoved = hiddenMatches ? hiddenMatches.length : 0;
  cleaned = cleaned.replace(HIDDEN_CHARS_REGEX, '');

  return { cleaned: cleaned.trim(), removedCount, hiddenCharsRemoved, removedSections };
}

/**
 * Format text based on the desired transformation
 */
export function formatText(text, formatType) {
  if (!text) return '';

  switch (formatType) {
    case 'uppercase':
      return text.toUpperCase();
    case 'lowercase':
      return text.toLowerCase();
    case 'propercase':
      return text.replace(/\b\w/g, char => char.toUpperCase());
    case 'removeExtraSpaces':
      return text.replace(/[ \t]+/g, ' ').replace(/\n{3,}/g, '\n\n').trim();
    case 'removeBlankLines':
      return text.split('\n').filter(line => line.trim() !== '').join('\n');
    case 'titlecase':
      const minorWords = new Set(['a', 'an', 'and', 'as', 'at', 'but', 'by', 'for', 'if', 'in', 'nor', 'of', 'on', 'or', 'so', 'the', 'to', 'up', 'yet']);
      return text.toLowerCase().split(' ').map((word, i) => {
        if (i === 0 || !minorWords.has(word)) {
          return word.charAt(0).toUpperCase() + word.slice(1);
        }
        return word;
      }).join(' ');
    case 'removeDuplicates':
      const lines = text.split('\n');
      return [...new Set(lines)].join('\n');
    case 'normalize':
      return text
        .replace(/[ \t]+/g, ' ')
        .replace(/\n{3,}/g, '\n\n')
        .split('\n')
        .map(line => line.trim())
        .join('\n')
        .trim();
    default:
      return text;
  }
}

/**
 * Get word count
 */
export function getWordCount(text) {
  if (!text || !text.trim()) return 0;
  return text.trim().split(/\s+/).length;
}

/**
 * Get character count
 */
export function getCharCount(text) {
  if (!text) return 0;
  return text.length;
}

/**
 * Estimate time saved (approx 1 second per removed section + 0.5s per 100 hidden chars)
 */
export function estimateTimeSaved(removedCount, hiddenCharsRemoved) {
  const secs = removedCount * 2 + Math.floor(hiddenCharsRemoved / 100) * 0.5;
  if (secs < 60) return `${Math.max(1, Math.round(secs))}s`;
  return `${Math.round(secs / 60)}m ${Math.round(secs % 60)}s`;
}

/**
 * Compare two texts and return diff segments
 */
export function compareTexts(original, cleaned) {
  const origParagraphs = original.split(/\n\s*\n/).map(p => p.trim()).filter(Boolean);
  const cleanParagraphs = cleaned.split(/\n\s*\n/).map(p => p.trim()).filter(Boolean);
  const cleanedSet = new Set(cleanParagraphs);

  const diff = origParagraphs.map(p => ({
    text: p,
    removed: !cleanedSet.has(p),
  }));

  return diff;
}

/**
 * Save to history in localStorage
 */
export function saveToHistory(original, cleaned, removedCount) {
  try {
    const history = getHistory();
    const entry = {
      id: Date.now(),
      timestamp: new Date().toISOString(),
      originalPreview: original.substring(0, 120) + (original.length > 120 ? '...' : ''),
      original,
      cleaned,
      removedCount,
    };
    history.unshift(entry);
    // Keep max 50 entries
    if (history.length > 50) history.pop();
    localStorage.setItem('smarttext_history', JSON.stringify(history));
    return entry;
  } catch {
    return null;
  }
}

/**
 * Get history array from localStorage
 */
export function getHistory() {
  try {
    const data = localStorage.getItem('smarttext_history');
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
}

/**
 * Clear all history
 */
export function clearHistory() {
  localStorage.removeItem('smarttext_history');
}

/**
 * Delete a single history entry
 */
export function deleteHistoryEntry(id) {
  const history = getHistory();
  const filtered = history.filter(e => e.id !== id);
  localStorage.setItem('smarttext_history', JSON.stringify(filtered));
  return filtered;
}

/**
 * Copy text to clipboard
 */
export async function copyToClipboard(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    // Fallback
    const ta = document.createElement('textarea');
    ta.value = text;
    document.body.appendChild(ta);
    ta.select();
    document.execCommand('copy');
    document.body.removeChild(ta);
    return true;
  }
}

/**
 * Download text as a .txt file
 */
export function downloadAsText(text, filename = 'smarttext-cleaned.txt') {
  const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

/**
 * Data Extraction
 */
export function extractData(text, type) {
  if (!text) return [];
  switch (type) {
    case 'emails':
      const emailRegex = /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g;
      return [...new Set(text.match(emailRegex) || [])];
    case 'urls':
      const urlRegex = /https?:\/\/(www\.)?[-a-zA-Z0-9@:%._\+~#=]{1,256}\.[a-zA-Z0-9()]{1,6}\b([-a-zA-Z0-9()@:%_\+.~#?&//=]*)/g;
      return [...new Set(text.match(urlRegex) || [])];
    case 'numbers':
      // Matches 123, 12,345, 12.34
      const numRegex = /\b\d{1,3}(,\d{3})*(\.\d+)?\b/g;
      return text.match(numRegex) || [];
    case 'hashtags':
      const hashRegex = /#[a-zA-Z0-9_]+/g;
      return [...new Set(text.match(hashRegex) || [])];
    default:
      return [];
  }
}

/**
 * Markdown Converter
 */
export function convertMarkdown(text, direction) {
  if (!text) return '';

  if (direction === 'mdToHtml') {
    let html = text
      .replace(/^### (.*$)/gim, '<h3>$1</h3>')
      .replace(/^## (.*$)/gim, '<h2>$1</h2>')
      .replace(/^# (.*$)/gim, '<h1>$1</h1>')
      .replace(/^\> (.*$)/gim, '<blockquote>$1</blockquote>')
      .replace(/\*\*(.*)\*\*/gim, '<strong>$1</strong>')
      .replace(/\*(.*)\*/gim, '<em>$1</em>')
      .replace(/\[(.*?)\]\((.*?)\)/gim, '<a href="$2">$1</a>')
      .replace(/\n\s*\n/g, '<br/><br/>')
      .replace(/`(.*?)`/g, '<code>$1</code>');
    return html.trim();
  } 
  
  if (direction === 'htmlToMd') {
    let md = text
      .replace(/<h1[^>]*>(.*?)<\/h1>/gi, '# $1\n\n')
      .replace(/<h2[^>]*>(.*?)<\/h2>/gi, '## $1\n\n')
      .replace(/<h3[^>]*>(.*?)<\/h3>/gi, '### $1\n\n')
      .replace(/<strong[^>]*>(.*?)<\/strong>/gi, '**$1**')
      .replace(/<b[^>]*>(.*?)<\/b>/gi, '**$1**')
      .replace(/<em[^>]*>(.*?)<\/em>/gi, '*$1*')
      .replace(/<i[^>]*>(.*?)<\/i>/gi, '*$1*')
      .replace(/<a[^>]*href="(.*?)"[^>]*>(.*?)<\/a>/gi, '[$2]($1)')
      .replace(/<br\s*\/?>/gi, '\n')
      .replace(/<p[^>]*>(.*?)<\/p>/gi, '$1\n\n')
      .replace(/<code[^>]*>(.*?)<\/code>/gi, '`$1`')
      .replace(/<[^>]+>/g, ''); // Strip remaining tags
    return md.trim();
  }

  return text;
}
