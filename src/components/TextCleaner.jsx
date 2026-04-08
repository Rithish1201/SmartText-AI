import { useState } from 'react';
import {
  cleanText,
  getWordCount,
  getCharCount,
  estimateTimeSaved,
  copyToClipboard,
  downloadAsText,
  saveToHistory,
} from '../utils/textProcessing';
import StatsBar from './StatsBar';
import DragDropZone from './DragDropZone';

export default function TextCleaner() {
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');
  const [stats, setStats] = useState(null);
  const [toast, setToast] = useState(null);
  const [customKeywords, setCustomKeywords] = useState('');
  const [showKeywords, setShowKeywords] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  const handleClean = () => {
    if (!input.trim()) {
      showToast('Please paste some text first', 'error');
      return;
    }

    setIsProcessing(true);
    setTimeout(() => {
      const extras = customKeywords
        .split(',')
        .map(k => k.trim())
        .filter(Boolean);

      const result = cleanText(input, extras);
      setOutput(result.cleaned);
      setStats({
        removedCount: result.removedCount,
        hiddenCharsRemoved: result.hiddenCharsRemoved,
        removedSections: result.removedSections,
        inputWords: getWordCount(input),
        outputWords: getWordCount(result.cleaned),
        inputChars: getCharCount(input),
        outputChars: getCharCount(result.cleaned),
        timeSaved: estimateTimeSaved(result.removedCount, result.hiddenCharsRemoved),
      });

      if (result.removedCount > 0 || result.hiddenCharsRemoved > 0) {
        saveToHistory(input, result.cleaned, result.removedCount);
        showToast(`Cleaned! Removed ${result.removedCount} section(s) and ${result.hiddenCharsRemoved} hidden character(s)`);
      } else {
        showToast('Text is already clean — no changes needed', 'info');
      }
      setIsProcessing(false);
    }, 400);
  };

  const handleCopy = async () => {
    if (!output) return;
    await copyToClipboard(output);
    showToast('Copied to clipboard!');
  };

  const handleDownload = () => {
    if (!output) return;
    downloadAsText(output);
    showToast('File downloaded!');
  };

  const handleClear = () => {
    setInput('');
    setOutput('');
    setStats(null);
  };

  return (
    <div className="space-y-6 animate-slide-up">
      {/* Header */}
      <div className="text-center mb-8">
        <h1 className="text-3xl sm:text-4xl font-extrabold mb-3">
          <span className="gradient-text">Text Cleaner</span>
        </h1>
        <p className="text-slate-400 max-w-lg mx-auto text-sm">
          Paste your text below to remove unwanted content, hidden characters, and blocked sections automatically.
        </p>
      </div>

      {/* Custom Keywords Toggle */}
      <div className="glass p-4">
        <button
          id="toggle-custom-keywords"
          onClick={() => setShowKeywords(!showKeywords)}
          className="btn-secondary text-xs"
        >
          <span>⚙️</span>
          <span>{showKeywords ? 'Hide' : 'Show'} Custom Keywords</span>
        </button>
        {showKeywords && (
          <div className="mt-3 animate-slide-up">
            <label className="text-xs text-slate-400 mb-1 block">
              Add custom keywords (comma-separated):
            </label>
            <input
              id="custom-keywords-input"
              type="text"
              value={customKeywords}
              onChange={e => setCustomKeywords(e.target.value)}
              placeholder="e.g., quiz, exam, restricted"
              className="w-full bg-black/20 border border-white/10 rounded-lg px-3 py-2 text-sm text-white outline-none focus:border-indigo-500/50 transition-colors"
            />
          </div>
        )}
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Input */}
        <div className="glass p-5 space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-semibold text-white flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-indigo-500" />
              Input Text
            </h2>
          </div>
          <DragDropZone isInputActive={true} onTextExtracted={(text) => setInput(text)}>
            <textarea
              id="cleaner-input"
              className="text-area w-full"
              rows={12}
              placeholder="Paste filthy text here or drop a .txt, .pdf, or .docx file..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
            />
          </DragDropZone>
        </div>

        {/* Output */}
        <div className="glass p-5 space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-semibold text-white flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
              Cleaned Output
            </h2>
            {output && (
              <span className="text-xs text-slate-500">
                {getWordCount(output)} words · {getCharCount(output)} chars
              </span>
            )}
          </div>
          <textarea
            id="cleaner-output"
            className="text-area"
            rows={12}
            placeholder="Cleaned text will appear here…"
            value={output}
            readOnly
          />
          {output && <StatsBar text={output} />}
        </div>
      </div>

      {/* Actions */}
      <div className="flex flex-wrap gap-3 justify-center">
        <button id="btn-clean" onClick={handleClean} className="btn-primary" disabled={isProcessing}>
          <span>{isProcessing ? '⏳' : '🧹'}</span>
          <span>{isProcessing ? 'Processing…' : 'Clean Text'}</span>
        </button>
        <button id="btn-copy" onClick={handleCopy} className="btn-success" disabled={!output}>
          <span>📋</span>
          <span>Copy</span>
        </button>
        <button id="btn-download" onClick={handleDownload} className="btn-secondary" disabled={!output}>
          <span>💾</span>
          <span>Download .txt</span>
        </button>
        <button id="btn-clear" onClick={handleClear} className="btn-danger">
          <span>🗑️</span>
          <span>Clear</span>
        </button>
      </div>

      {/* Stats */}
      {stats && (
        <div className="glass p-5 animate-slide-up">
          <h3 className="text-sm font-semibold text-white mb-4 flex items-center gap-2">
            <span>📊</span> Cleaning Report
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <StatCard label="Sections Removed" value={stats.removedCount} color="text-red-400" />
            <StatCard label="Hidden Chars" value={stats.hiddenCharsRemoved} color="text-amber-400" />
            <StatCard label="Words Kept" value={stats.outputWords} color="text-emerald-400" />
            <StatCard label="Time Saved" value={stats.timeSaved} color="text-cyan-400" />
          </div>

          {stats.removedSections.length > 0 && (
            <div className="mt-4 space-y-2">
              <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Removed Sections:</h4>
              <div className="space-y-2 max-h-48 overflow-y-auto">
                {stats.removedSections.map((section, i) => (
                  <div key={i} className="diff-removed text-xs">
                    {section.length > 200 ? section.substring(0, 200) + '…' : section}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Toast */}
      {toast && (
        <div className={`toast toast-${toast.type}`}>
          <span>{toast.type === 'success' ? '✅' : toast.type === 'error' ? '❌' : 'ℹ️'}</span>
          {toast.message}
        </div>
      )}
    </div>
  );
}

function StatCard({ label, value, color }) {
  return (
    <div className="bg-white/5 rounded-xl p-3.5 text-center border border-white/5 hover:border-white/10 transition-all">
      <div className={`text-2xl font-bold ${color}`}>{value}</div>
      <div className="text-xs text-slate-500 mt-1">{label}</div>
    </div>
  );
}
