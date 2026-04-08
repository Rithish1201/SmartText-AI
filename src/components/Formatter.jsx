import { useState } from 'react';
import { formatText, getWordCount, getCharCount, copyToClipboard } from '../utils/textProcessing';
import StatsBar from './StatsBar';
import DragDropZone from './DragDropZone';

const FORMAT_OPTIONS = [
  { key: 'uppercase', label: 'UPPERCASE', icon: '🔠', desc: 'Convert all text to uppercase' },
  { key: 'lowercase', label: 'lowercase', icon: '🔡', desc: 'Convert all text to lowercase' },
  { key: 'propercase', label: 'Proper Case', icon: '🔤', desc: 'Capitalize first letter of each word' },
  { key: 'titlecase', label: 'Title Case', icon: '📝', desc: 'Smart capitalization for titles and headings' },
  { key: 'removeDuplicates', label: 'Remove Duplicates', icon: '📑', desc: 'Remove duplicate lines from lists or data' },
  { key: 'removeExtraSpaces', label: 'Remove Extra Spaces', icon: '↔️', desc: 'Collapse multiple spaces and blank lines' },
  { key: 'removeBlankLines', label: 'Remove Blank Lines', icon: '📄', desc: 'Remove all empty lines' },
  { key: 'normalize', label: 'Normalize All', icon: '✨', desc: 'Trim, remove extra spaces, and clean up' },
];

export default function Formatter() {
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');
  const [activeFormat, setActiveFormat] = useState(null);
  const [toast, setToast] = useState(null);

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  const handleFormat = (formatType) => {
    if (!input.trim()) {
      showToast('Please enter some text first', 'error');
      return;
    }
    setActiveFormat(formatType);
    const result = formatText(input, formatType);
    setOutput(result);
    showToast(`Applied: ${FORMAT_OPTIONS.find(f => f.key === formatType)?.label}`);
  };

  const handleCopy = async () => {
    if (!output) return;
    await copyToClipboard(output);
    showToast('Copied to clipboard!');
  };

  return (
    <div className="space-y-6 animate-slide-up">
      {/* Header */}
      <div className="text-center mb-8">
        <h1 className="text-3xl sm:text-4xl font-extrabold mb-3">
          <span className="gradient-text">Text Formatter</span>
        </h1>
        <p className="text-slate-400 max-w-lg mx-auto text-sm">
          Transform your text with various formatting options. Choose a format and see the result instantly.
        </p>
      </div>

      {/* Format Options */}
      <div className="glass p-5">
        <h2 className="text-sm font-semibold text-white mb-4 flex items-center gap-2">
          <span>🎨</span> Format Options
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {FORMAT_OPTIONS.map(opt => (
            <button
              key={opt.key}
              id={`format-${opt.key}`}
              onClick={() => handleFormat(opt.key)}
              className={`p-3.5 rounded-xl text-left transition-all duration-300 cursor-pointer border ${
                activeFormat === opt.key
                  ? 'bg-indigo-500/20 border-indigo-500/40 shadow-lg shadow-indigo-500/10'
                  : 'bg-white/5 border-white/5 hover:bg-white/10 hover:border-white/15'
              }`}
            >
              <div className="text-lg mb-1">{opt.icon}</div>
              <div className="text-sm font-semibold text-white">{opt.label}</div>
              <div className="text-xs text-slate-500 mt-0.5">{opt.desc}</div>
            </button>
          ))}
        </div>
      </div>

      {/* Text Areas */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="glass p-5 space-y-3 w-full">
          <h2 className="text-sm font-semibold text-white flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-indigo-500" />
            Original Text
          </h2>
          <DragDropZone isInputActive={true} onTextExtracted={(text) => setInput(text)}>
            <textarea
              id="formatter-input"
              className="text-area w-full"
              rows={10}
              placeholder="Paste text here or drop a file..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
            />
          </DragDropZone>
          <div className="flex justify-between items-center text-xs text-slate-400">
            <span>{input.length} characters</span>
            <button 
              onClick={() => setInput('')}
              className="hover:text-rose-400 transition-colors cursor-pointer"
            >
              Clear Input
            </button>
          </div>
        </div>

        <div className="glass p-5 space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-semibold text-white flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
              Formatted Output
            </h2>
            {output && (
              <span className="text-xs text-slate-500">{getCharCount(output)} chars</span>
            )}
          </div>
          <textarea
            id="formatter-output"
            className="text-area"
            rows={10}
            placeholder="Formatted text appears here…"
            value={output}
            readOnly
          />
          {output && <StatsBar text={output} />}
        </div>
      </div>

      {/* Actions */}
      <div className="flex flex-wrap gap-3 justify-center">
        <button id="formatter-copy" onClick={handleCopy} className="btn-success" disabled={!output}>
          <span>📋</span>
          <span>Copy Result</span>
        </button>
        <button
          id="formatter-clear"
          onClick={() => { setInput(''); setOutput(''); setActiveFormat(null); }}
          className="btn-danger"
        >
          <span>🗑️</span>
          <span>Clear All</span>
        </button>
      </div>

      {/* Toast */}
      {toast && (
        <div className={`toast toast-${toast.type}`}>
          <span>{toast.type === 'success' ? '✅' : '❌'}</span>
          {toast.message}
        </div>
      )}
    </div>
  );
}
