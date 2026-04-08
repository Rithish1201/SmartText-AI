import { useState, useEffect } from 'react';
import { getHistory, clearHistory, deleteHistoryEntry, copyToClipboard } from '../utils/textProcessing';

export default function History({ onReload }) {
  const [history, setHistory] = useState([]);
  const [expandedId, setExpandedId] = useState(null);
  const [toast, setToast] = useState(null);

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  useEffect(() => {
    setHistory(getHistory());
  }, []);

  const handleClearAll = () => {
    clearHistory();
    setHistory([]);
    showToast('History cleared');
  };

  const handleDelete = (id) => {
    const updated = deleteHistoryEntry(id);
    setHistory(updated);
    showToast('Entry deleted');
  };

  const handleCopy = async (text) => {
    await copyToClipboard(text);
    showToast('Copied to clipboard!');
  };

  const formatDate = (isoString) => {
    const date = new Date(isoString);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <div className="space-y-6 animate-slide-up">
      {/* Header */}
      <div className="text-center mb-8">
        <h1 className="text-3xl sm:text-4xl font-extrabold mb-3">
          <span className="gradient-text">History</span>
        </h1>
        <p className="text-slate-400 max-w-lg mx-auto text-sm">
          View and manage your previously cleaned texts. Reload or copy any past result.
        </p>
      </div>

      {/* Actions */}
      {history.length > 0 && (
        <div className="flex justify-between items-center">
          <span className="stat-pill">
            📋 {history.length} entries
          </span>
          <button id="clear-all-history" onClick={handleClearAll} className="btn-danger text-xs">
            <span>🗑️</span>
            <span>Clear All</span>
          </button>
        </div>
      )}

      {/* History List */}
      {history.length === 0 ? (
        <div className="glass p-12 text-center">
          <div className="text-5xl mb-4">📭</div>
          <h3 className="text-lg font-semibold text-white mb-2">No History Yet</h3>
          <p className="text-sm text-slate-500">
            Clean some text first and it will appear here automatically.
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {history.map((entry, index) => (
            <div
              key={entry.id}
              className="glass p-4 transition-all duration-300 hover:bg-white/[0.06]"
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <div
                className="flex items-start justify-between gap-4 cursor-pointer"
                onClick={() => setExpandedId(expandedId === entry.id ? null : entry.id)}
              >
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xs font-medium text-indigo-400">#{history.length - index}</span>
                    <span className="text-xs text-slate-600">•</span>
                    <span className="text-xs text-slate-500">{formatDate(entry.timestamp)}</span>
                  </div>
                  <p className="text-sm text-slate-300 truncate">{entry.originalPreview}</p>
                  <div className="flex items-center gap-2 mt-1.5">
                    <span className="stat-pill text-[10px]">
                      ❌ {entry.removedCount} removed
                    </span>
                  </div>
                </div>
                <span className={`text-slate-500 transition-transform duration-300 ${expandedId === entry.id ? 'rotate-180' : ''}`}>
                  ▼
                </span>
              </div>

              {/* Expanded Content */}
              {expandedId === entry.id && (
                <div className="mt-4 space-y-3 animate-slide-up border-t border-white/5 pt-4">
                  <div>
                    <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">Cleaned Text:</h4>
                    <p className="text-sm text-slate-300 bg-white/5 rounded-lg p-3 max-h-40 overflow-y-auto leading-relaxed">
                      {entry.cleaned || 'No cleaned text available'}
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <button
                      onClick={() => handleCopy(entry.cleaned)}
                      className="btn-success text-xs"
                    >
                      <span>📋</span>
                      <span>Copy Cleaned</span>
                    </button>
                    {onReload && (
                      <button
                        onClick={() => onReload(entry.original)}
                        className="btn-primary text-xs"
                      >
                        <span>🔄</span>
                        <span>Reload</span>
                      </button>
                    )}
                    <button
                      onClick={() => handleDelete(entry.id)}
                      className="btn-danger text-xs"
                    >
                      <span>🗑️</span>
                      <span>Delete</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Toast */}
      {toast && (
        <div className={`toast toast-${toast.type}`}>
          <span>✅</span>
          {toast.message}
        </div>
      )}
    </div>
  );
}
