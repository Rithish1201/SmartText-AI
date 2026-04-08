import { useState } from 'react';
import { cleanText, compareTexts, getWordCount } from '../utils/textProcessing';

export default function CompareView() {
  const [input, setInput] = useState('');
  const [diff, setDiff] = useState(null);
  const [cleanedText, setCleanedText] = useState('');
  const [stats, setStats] = useState(null);

  const handleCompare = () => {
    if (!input.trim()) return;
    const result = cleanText(input);
    setCleanedText(result.cleaned);
    const diffResult = compareTexts(input, result.cleaned);
    setDiff(diffResult);
    setStats({
      total: diffResult.length,
      removed: diffResult.filter(d => d.removed).length,
      kept: diffResult.filter(d => !d.removed).length,
    });
  };

  return (
    <div className="space-y-6 animate-slide-up">
      {/* Header */}
      <div className="text-center mb-8">
        <h1 className="text-3xl sm:text-4xl font-extrabold mb-3">
          <span className="gradient-text">Compare Mode</span>
        </h1>
        <p className="text-slate-400 max-w-lg mx-auto text-sm">
          See a side-by-side comparison of your original text vs. the cleaned version with highlighted changes.
        </p>
      </div>

      {/* Input */}
      <div className="glass p-5 space-y-3">
        <h2 className="text-sm font-semibold text-white flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-indigo-500" />
          Paste Text to Compare
        </h2>
        <textarea
          id="compare-input"
          className="text-area"
          rows={8}
          placeholder="Paste your text here and click Compare to see the differences…"
          value={input}
          onChange={e => setInput(e.target.value)}
        />
        <div className="flex justify-center">
          <button id="btn-compare" onClick={handleCompare} className="btn-primary">
            <span>🔍</span>
            <span>Compare</span>
          </button>
        </div>
      </div>

      {/* Stats */}
      {stats && (
        <div className="flex flex-wrap gap-3 justify-center animate-fade-in">
          <span className="stat-pill">
            📊 Total: <span className="text-white font-semibold ml-1">{stats.total}</span>
          </span>
          <span className="stat-pill">
            ✅ Kept: <span className="text-emerald-400 font-semibold ml-1">{stats.kept}</span>
          </span>
          <span className="stat-pill">
            ❌ Removed: <span className="text-red-400 font-semibold ml-1">{stats.removed}</span>
          </span>
        </div>
      )}

      {/* Side-by-Side */}
      {diff && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 animate-slide-up">
          {/* Original */}
          <div className="glass p-5 space-y-3">
            <h2 className="text-sm font-semibold text-white flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-amber-500" />
              Original Text
              <span className="text-xs text-slate-500 ml-auto">{getWordCount(input)} words</span>
            </h2>
            <div className="space-y-2 max-h-[500px] overflow-y-auto pr-2">
              {diff.map((segment, i) => (
                <div
                  key={i}
                  className={`text-sm rounded-lg p-3 transition-all ${
                    segment.removed
                      ? 'bg-red-500/10 border border-red-500/20 text-red-300/80 line-through'
                      : 'bg-white/5 border border-white/5 text-slate-300'
                  }`}
                >
                  {segment.removed && (
                    <span className="inline-block text-[10px] uppercase tracking-wider font-bold text-red-400 mb-1">
                      ✕ REMOVED
                    </span>
                  )}
                  <p className="leading-relaxed">{segment.text}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Cleaned */}
          <div className="glass p-5 space-y-3">
            <h2 className="text-sm font-semibold text-white flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
              Cleaned Text
              <span className="text-xs text-slate-500 ml-auto">{getWordCount(cleanedText)} words</span>
            </h2>
            <div className="space-y-2 max-h-[500px] overflow-y-auto pr-2">
              {diff
                .filter(segment => !segment.removed)
                .map((segment, i) => (
                  <div
                    key={i}
                    className="text-sm rounded-lg p-3 bg-emerald-500/5 border border-emerald-500/10 text-slate-300"
                  >
                    <p className="leading-relaxed">{segment.text}</p>
                  </div>
                ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
