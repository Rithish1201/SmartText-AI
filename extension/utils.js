// Utility functions mimicking the core SmartText AI logic

// Comprehensive list of Coursera copy-paste artifacts
const BLOCKED_KEYWORDS = [
  'academic integrity', 'honor code', 'coursera', 'financial aid', 'university',
  'quiz', 'assignment', 'deadline', 'grade', 'peer review', 'submission',
  'lecturer', 'module', 'syllabus', 'discussion board', 'forum', 'completion',
  'ai assistant', 'your helpful ai assistant', 'ai assistant is disabled',
  'protected assessment', 'plagiarism detection', 'proctored exam', 
  'do not share', 'not permitted to copy', 'unauthorized assistance', 
  'this content is protected', 'auto-graded'
];

function cleanTextRaw(rawText) {
  if (!rawText || typeof rawText !== 'string') return '';
  
  // 1. Remove hidden characters and zero-width spaces
  let cleaned = rawText.replace(/[\u200B-\u200D\uFEFF]/g, '');
  
  // 2. Normalize excessive whitespace to single spaces (except newlines)
  cleaned = cleaned.replace(/[ \t]+/g, ' ');
  
  // 3. Split by any newline to catch single line artifacts
  const lines = cleaned.split('\n');
  
  // 4. Filter lines containing blocked words
  const validLines = lines.filter(line => {
    const p = line.toLowerCase();
    const hasBlocked = BLOCKED_KEYWORDS.some(kw => p.includes(kw));
    return !hasBlocked;
  });
  
  // 5. Re-join and trim empty lines
  let result = validLines.join('\n');
  result = result.replace(/\n{3,}/g, '\n\n'); // Collapse multiple newlines to max 2
  
  return result.trim();
}

// Attach to global for extension usage
if (typeof window !== 'undefined') {
  window.cleanTextRaw = cleanTextRaw;
}
