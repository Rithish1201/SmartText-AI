import { useState } from 'react';
import { convertMarkdown, copyToClipboard } from '../utils/textProcessing';
import StatsBar from '../components/StatsBar';
import DragDropZone from '../components/DragDropZone';

export default function Converter() {
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');
  const [direction, setDirection] = useState('mdToHtml');
  const [toast, setToast] = useState(null);

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  const handleConvert = () => {
    if (!input.trim()) return;
    const res = convertMarkdown(input, direction);
    setOutput(res);
    showToast('Converted Successfully!');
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
          <span className="gradient-text">Format Converter</span>
        </h1>
        <p className="text-slate-400 max-w-lg mx-auto text-sm">
          Quickly swap between Markdown and HTML syntax.
        </p>
      </div>

      <div className="flex justify-center mb-4">
        <div className="glass p-1 rounded-xl flex gap-1">
          <button
            onClick={() => { setDirection('mdToHtml'); setOutput(''); setInput(''); }}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${direction === 'mdToHtml' ? 'bg-indigo-500 text-white' : 'text-slate-400 hover:text-white'}`}
          >
            Markdown to HTML
          </button>
          <button
            onClick={() => { setDirection('htmlToMd'); setOutput(''); setInput(''); }}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${direction === 'htmlToMd' ? 'bg-indigo-500 text-white' : 'text-slate-400 hover:text-white'}`}
          >
            HTML to Markdown
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="glass p-5 space-y-3 w-full">
          <h2 className="text-sm font-semibold text-white flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-indigo-500" />
            Input ({direction === 'mdToHtml' ? 'Markdown' : 'HTML'})
          </h2>
          <DragDropZone isInputActive={true} onTextExtracted={(text) => setInput(text)}>
            <textarea
              className="text-area w-full font-mono text-sm"
              rows={14}
              placeholder={`Type or paste ${direction === 'mdToHtml' ? 'Markdown' : 'HTML'} here or drop file...`}
              value={input}
              onChange={e => setInput(e.target.value)}
            />
          </DragDropZone>
        </div>

        <div className="glass p-5 space-y-3 w-full">
          <h2 className="text-sm font-semibold text-white flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500" />
            Output ({direction === 'mdToHtml' ? 'HTML' : 'Markdown'})
          </h2>
          <textarea
            className="text-area w-full font-mono text-sm"
            rows={14}
            placeholder="Result appears here..."
            value={output}
            readOnly
          />
          {output && <StatsBar text={output} />}
        </div>
      </div>

      <div className="flex gap-3 justify-center">
        <button onClick={handleConvert} className="btn-primary" disabled={!input}>
          <span>🔄</span> Convert
        </button>
        <button onClick={handleCopy} className="btn-success" disabled={!output}>
          <span>📋</span> Copy
        </button>
      </div>

      {toast && (
        <div className={`toast toast-${toast.type}`}>
          <span>✅</span>
          {toast.message}
        </div>
      )}
    </div>
  );
}
