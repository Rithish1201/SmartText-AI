import { useState } from 'react';
import { extractData, copyToClipboard } from '../utils/textProcessing';
import StatsBar from '../components/StatsBar';
import DragDropZone from '../components/DragDropZone';

export default function Extractor() {
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');
  const [activeType, setActiveType] = useState('emails');
  const [toast, setToast] = useState(null);

  const OPTIONS = [
    { key: 'emails', label: 'Emails', icon: '📧' },
    { key: 'urls', label: 'URLs / Links', icon: '🔗' },
    { key: 'numbers', label: 'Numbers', icon: '🔢' },
    { key: 'hashtags', label: 'Hashtags', icon: '🏷️' },
  ];

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  const handleExtract = (type) => {
    setActiveType(type);
    if (!input.trim()) return;
    
    const results = extractData(input, type);
    if (results.length === 0) {
      setOutput(`No ${type} found.`);
    } else {
      setOutput(results.join('\n'));
      showToast(`Found ${results.length} ${type}!`);
    }
  };

  const handleCopy = async () => {
    if (!output) return;
    await copyToClipboard(output);
    showToast('Copied to clipboard!');
  };

  return (
    <div className="space-y-6 animate-slide-up w-full">
      <div className="text-center mb-8">
        <h1 className="text-3xl sm:text-4xl font-extrabold mb-3">
          <span className="gradient-text">Data Extractor</span>
        </h1>
        <p className="text-slate-400 max-w-lg mx-auto text-sm">
          Instantly pull emails, links, numbers, and tags from messy text dumps.
        </p>
      </div>

      <div className="glass p-5">
        <div className="flex flex-wrap gap-2 justify-center">
          {OPTIONS.map(opt => (
            <button
              key={opt.key}
              onClick={() => handleExtract(opt.key)}
              className={`px-4 py-2 rounded-lg font-medium text-sm transition-all ${
                activeType === opt.key
                  ? 'bg-indigo-500 text-white shadow-lg shadow-indigo-500/20'
                  : 'bg-white/5 text-slate-300 hover:bg-white/10'
              }`}
            >
              <span className="mr-2">{opt.icon}</span>
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="glass p-5 space-y-3 w-full">
          <h2 className="text-sm font-semibold text-white flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-indigo-500" />
            Paste Raw Text
          </h2>
          <DragDropZone isInputActive={true} onTextExtracted={(text) => {
              setInput(text);
              if (text && activeType) {
                const res = extractData(text, activeType);
                setOutput(res.length ? res.join('\n') : `No ${activeType} found.`);
              }
          }}>
            <textarea
              className="text-area w-full"
              rows={12}
              placeholder={`Paste text here or drop a file to extract ${activeType}...`}
              value={input}
              onChange={e => {
                setInput(e.target.value);
                if (e.target.value && activeType) {
                  const res = extractData(e.target.value, activeType);
                  setOutput(res.length ? res.join('\n') : `No ${activeType} found.`);
                } else {
                  setOutput('');
                }
              }}
            />
          </DragDropZone>
        </div>

        <div className="glass p-5 space-y-3 w-full">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-semibold text-white flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
              Extracted Results
            </h2>
          </div>
          <textarea
            className="text-area w-full"
            rows={12}
            placeholder="Results will appear here..."
            value={output}
            readOnly
          />
          {output && !output.startsWith('No') && <StatsBar text={output} />}
        </div>
      </div>

      <div className="flex gap-3 justify-center">
        <button onClick={handleCopy} className="btn-success" disabled={!output || output.startsWith('No')}>
          <span>📋</span> Copy Results
        </button>
        <button onClick={() => { setInput(''); setOutput(''); }} className="btn-danger">
          <span>🗑️</span> Clear
        </button>
      </div>

      {toast && (
        <div className={`toast toast-${toast.type}`}>
          <span>{toast.type === 'success' ? '✅' : '❌'}</span>
          {toast.message}
        </div>
      )}
    </div>
  );
}
